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
	Status            string  `json:"status"`
	InterviewSchedule *string `json:"interview_schedule"`
	InterviewLocation *string `json:"interview_location"`
	EmployerNote      *string `json:"employer_note"`
}

func (f *UpdateStatus) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.Required, rule.In(
			models.AppPending,
			models.AppShortlisted,
			models.AppInterview,
			models.AppAccepted,
			models.AppRejected,
		)),
		rule.Field(&f.InterviewSchedule, rule.Max(150)),
		rule.Field(&f.InterviewLocation, rule.Max(255)),
		rule.Field(&f.EmployerNote, rule.Max(1000)),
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

	err = actions.UpdateApplicationStatus(r, &app, actions.ApplicationProgressUpdate{
		Status:            form.Status,
		InterviewSchedule: form.InterviewSchedule,
		InterviewLocation: form.InterviewLocation,
		EmployerNote:      form.EmployerNote,
	})
	if err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Progress lamaran pelamar diperbarui.")

	return web.Back()
}
