package employerdashboard

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if user.IsSuperAdmin() {
		return web.Redirect("/admin/dashboard")
	}

	totalGigs, err := model.Query[models.Gig]().
		WhereEq("employer_id", user.ID).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	openGigs, err := model.Query[models.Gig]().
		WhereEq("employer_id", user.ID).
		Scope(models.OpenGigs).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	myGigIDs := model.Query[models.Gig]().
		WhereEq("employer_id", user.ID).
		Select("id")

	pendingApplicants, err := model.Query[models.GigApplication]().
		WhereIn("gig_id", myGigIDs).
		WhereEq("status", models.AppPending).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	acceptedWorkers, err := model.Query[models.GigApplication]().
		WhereIn("gig_id", myGigIDs).
		WhereEq("status", models.AppAccepted).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	recentApplications, err := model.Query[models.GigApplication]().
		WhereIn("gig_id", myGigIDs).
		With("gig", "seeker").
		Latest("created_at").
		OrderByDesc("id").
		Limit(5).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	myGigs, err := model.Query[models.Gig]().
		WhereEq("employer_id", user.ID).
		With("category").
		WithCount("applications").
		Latest("created_at").
		OrderByDesc("id").
		Limit(5).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Employer/Dashboard", inertia.Props{
		"stats": map[string]int{
			"total_gigs":         totalGigs,
			"open_gigs":          openGigs,
			"pending_applicants": pendingApplicants,
			"accepted_workers":   acceptedWorkers,
		},
		"recentApplications": recentApplications,
		"myGigs":             myGigs,
	})
}
