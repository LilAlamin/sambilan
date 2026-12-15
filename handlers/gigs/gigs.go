package gigs

import (
	"net/http"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type GigFilters struct {
	Q        string `json:"q"`
	Category string `json:"category"`
	WorkType string `json:"work_type"`
	PayType  string `json:"pay_type"`
}

func (f *GigFilters) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.WorkType, rule.In(models.WorkOnsite, models.WorkRemote, models.WorkHybrid)),
		rule.Field(&f.PayType, rule.In(models.PayHourly, models.PayDaily, models.PayFixed)),
	)
}

func Index(r *web.Request) *web.Response {
	var filters GigFilters
	if err := r.QueryInto(&filters); err != nil {
		return web.Fail(err)
	}

	gigs, err := model.Query[models.Gig]().
		Scope(models.OpenGigs).
		With("category", "employer.employer_profile").
		WithCount("applications").
		When(filters.Q != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			pattern := "%" + filters.Q + "%"
			return q.WhereGroup(func(sub *model.Builder[models.Gig]) *model.Builder[models.Gig] {
				return sub.
					WhereLike("title", pattern, false).
					OrWhereLike("description", pattern, false).
					OrWhereLike("location", pattern, false)
			})
		}).
		When(filters.Category != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			catIDs := model.Query[models.Category]().WhereEq("slug", filters.Category).Select("id")
			return q.WhereIn("category_id", catIDs)
		}).
		When(filters.WorkType != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			return q.WhereEq("work_type", filters.WorkType)
		}).
		When(filters.PayType != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			return q.WhereEq("pay_type", filters.PayType)
		}).
		Latest("published_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	categories, err := model.Query[models.Category]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	appliedStatuses := map[int64]string{}
	if user := models.CurrentUser(r); user != nil && len(gigs) > 0 {
		myApps, err := model.Query[models.GigApplication]().
			WhereEq("seeker_id", user.ID).
			WhereIn("gig_id", model.Keys(gigs)).
			Get(r)
		if err != nil {
			return web.Fail(err)
		}
		for _, app := range myApps {
			appliedStatuses[app.GigID] = app.Status
		}
	}

	return inertia.Render("Gigs/Index", inertia.Props{
		"gigs":            gigs,
		"categories":      categories,
		"filters":         filters,
		"appliedStatuses": appliedStatuses,
	})
}

func Show(r *web.Request) *web.Response {
	gig, err := model.Query[models.Gig]().
		With("category", "employer.employer_profile").
		WithCount("applications").
		FromRoute(r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	canInspectHidden := user != nil && (user.ID == gig.EmployerID || user.IsSuperAdmin())
	if (gig.Status == models.GigDraft || gig.Status == models.GigTakenDown) && !canInspectHidden {
		return web.Abort(http.StatusNotFound)
	}
	if gig.Employer != nil && gig.Employer.IsSuspended() && !canInspectHidden {
		return web.Abort(http.StatusNotFound)
	}

	var myApplication *models.GigApplication
	if user != nil {
		app, err := model.Query[models.GigApplication]().
			WhereEq("gig_id", gig.ID).
			WhereEq("seeker_id", user.ID).
			First(r)
		if err != nil && !db.IsNotFound(err) {
			return web.Fail(err)
		}
		if err == nil {
			myApplication = &app
		}
	}

	return inertia.Render("Gigs/Show", inertia.Props{
		"gig":           gig,
		"myApplication": myApplication,
	})
}
