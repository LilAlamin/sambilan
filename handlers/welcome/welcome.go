package welcome

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	featuredGigs, err := model.Query[models.Gig]().
		Scope(models.OpenGigs).
		With("category", "employer.employer_profile").
		WithCount("applications").
		Latest("published_at").
		OrderByDesc("id").
		Limit(6).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	categories, err := model.Query[models.Category]().
		OrderBy("name").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	openGigsCount, err := model.Query[models.Gig]().
		Scope(models.OpenGigs).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Welcome", inertia.Props{
		"featuredGigs":  featuredGigs,
		"categories":    categories,
		"openGigsCount": openGigsCount,
	})
}
