package employerapplications

import (
	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/actions"
	"app/models"
)

type UpdateStatus struct {
	Status string `json:"status"`
}

func (f *UpdateStatus) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.Required, rule.In(
			models.AppPending,
			models.AppShortlisted,
			models.AppAccepted,
			models.AppRejected,
		)),
	)
}

func Update(r *web.Request) *web.Response {
	app, err := model.FromRoute[models.GigApplication](r, "application")
	if err != nil {
		return web.Fail(err)
	}

	gig, err := model.Find[models.Gig](r, app.GigID)
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.ReviewApplication(&gig)); err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateStatus]()
	if err != nil {
		return web.Fail(err)
	}

	if err := actions.UpdateApplicationStatus(r, &app, form.Status); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Status pelamar diperbarui.")

	return web.Back()
}

