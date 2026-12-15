package applications

import (
	"errors"

	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/actions"
	"app/models"
)

type StoreApplication struct {
	CoverNote   string `json:"cover_note"`
	ProposedPay *int64 `json:"proposed_pay"`
}

func (f *StoreApplication) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.CoverNote, rule.Required, rule.Min(10), rule.Max(2000)),
		rule.Field(&f.ProposedPay, rule.Min(1000)),
	)
}

func Index(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	applications, err := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		With("gig.category", "gig.employer.employer_profile").
		Latest("created_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Applications/Index", inertia.Props{
		"applications": applications,
	})
}

func Store(r *web.Request) *web.Response {
	gig, err := model.FromRoute[models.Gig](r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[StoreApplication]()
	if err != nil {
		return web.Fail(err)
	}

	_, err = actions.ApplyToGig(r, models.CurrentUser(r), &gig, form.CoverNote, form.ProposedPay)
	if errors.Is(err, actions.ErrGigNotOpen) || errors.Is(err, actions.ErrOwnGig) || errors.Is(err, actions.ErrDuplicateApplication) {
		return web.Invalid("cover_note", err.Error())
	}
	if err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Lamaran berhasil dikirim!")

	return web.RedirectRoute("applications.index")
}

func Destroy(r *web.Request) *web.Response {
	app, err := model.FromRoute[models.GigApplication](r, "application")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.WithdrawApplication(&app)); err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &app); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Lamaran dibatalkan.")

	return web.Back()
}
