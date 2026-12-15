package admindashboard

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	totalUsers, err := model.Query[models.User]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	suspendedUsers, err := model.Query[models.User]().WhereNotNull("suspended_at").Count(r)
	if err != nil {
		return web.Fail(err)
	}

	openGigs, err := model.Query[models.Gig]().Scope(models.OpenGigs).Count(r)
	if err != nil {
		return web.Fail(err)
	}

	takenDownGigs, err := model.Query[models.Gig]().WhereEq("status", models.GigTakenDown).Count(r)
	if err != nil {
		return web.Fail(err)
	}

	totalApplications, err := model.Query[models.GigApplication]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	acceptedApplications, err := model.Query[models.GigApplication]().
		WhereEq("status", models.AppAccepted).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	totalCategories, err := model.Query[models.Category]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	totalConversations, err := model.Query[models.Conversation]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	categories, err := model.Query[models.Category]().
		WithCount("gigs").
		OrderBy("name").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	recentGigs, err := model.Query[models.Gig]().
		With("category", "employer.employer_profile").
		WithCount("applications").
		Latest("created_at").
		OrderByDesc("id").
		Limit(5).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	recentUsers, err := model.Query[models.User]().
		WithCount("posted_gigs", "applications").
		Latest("created_at").
		OrderByDesc("id").
		Limit(5).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Dashboard", inertia.Props{
		"stats": map[string]int{
			"total_users":           totalUsers,
			"suspended_users":       suspendedUsers,
			"open_gigs":             openGigs,
			"taken_down_gigs":       takenDownGigs,
			"total_applications":    totalApplications,
			"accepted_applications": acceptedApplications,
			"total_categories":      totalCategories,
			"total_conversations":   totalConversations,
		},
		"categories":  categories,
		"recentGigs":  recentGigs,
		"recentUsers": recentUsers,
	})
}
