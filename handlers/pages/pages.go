package pages

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func HowItWorks(r *web.Request) *web.Response {
	return inertia.Render("Public/HowItWorks", nil)
}

func ForEmployers(r *web.Request) *web.Response {
	openGigsCount, err := model.Query[models.Gig]().
		Scope(models.OpenGigs).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Public/ForEmployers", inertia.Props{
		"openGigsCount": openGigsCount,
	})
}

func Help(r *web.Request) *web.Response {
	return inertia.Render("Public/Help", nil)
}

func About(r *web.Request) *web.Response {
	openGigsCount, err := model.Query[models.Gig]().
		Scope(models.OpenGigs).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Public/About", inertia.Props{
		"openGigsCount": openGigsCount,
	})
}

func Terms(r *web.Request) *web.Response {
	return inertia.Render("Public/Terms", nil)
}

func Privacy(r *web.Request) *web.Response {
	return inertia.Render("Public/Privacy", nil)
}
