package adminusers

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UserFilters struct {
	Q      string `json:"q"`
	Status string `json:"status"`
	Role   string `json:"role"`
}

func (f *UserFilters) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.In("active", "suspended")),
		rule.Field(&f.Role, rule.In(models.RoleUser, models.RoleSuperAdmin)),
	)
}

func Index(r *web.Request) *web.Response {
	var filters UserFilters
	if err := r.QueryInto(&filters); err != nil {
		return web.Fail(err)
	}

	users, err := model.Query[models.User]().
		With("employer_profile").
		WithCount("posted_gigs", "applications").
		When(filters.Q != "", func(q *model.Builder[models.User]) *model.Builder[models.User] {
			pattern := "%" + filters.Q + "%"
			return q.WhereGroup(func(sub *model.Builder[models.User]) *model.Builder[models.User] {
				return sub.
					WhereLike("name", pattern, false).
					OrWhereLike("email", pattern, false).
					OrWhereLike("location", pattern, false)
			})
		}).
		When(filters.Status == "active", func(q *model.Builder[models.User]) *model.Builder[models.User] {
			return q.WhereNull("suspended_at")
		}).
		When(filters.Status == "suspended", func(q *model.Builder[models.User]) *model.Builder[models.User] {
			return q.WhereNotNull("suspended_at")
		}).
		When(filters.Role != "", func(q *model.Builder[models.User]) *model.Builder[models.User] {
			return q.WhereEq("role", filters.Role)
		}).
		Latest("created_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Users/Index", inertia.Props{
		"users":   users,
		"filters": filters,
	})
}
