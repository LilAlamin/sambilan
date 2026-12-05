package dashboards

import (
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	return web.Redirect(models.CurrentUser(r).HomePath())
}

