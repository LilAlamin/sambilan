package modeswitches

import (
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type SwitchMode struct {
	Mode string `json:"mode"`
}

func (f *SwitchMode) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Mode, rule.Required, rule.In(models.ModeSeeker, models.ModeEmployer)),
	)
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[SwitchMode]()
	if err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	if err := model.Update(r, user, db.Values{"active_mode": form.Mode}); err != nil {
		return web.Fail(err)
	}

	if form.Mode == models.ModeEmployer {
		inertia.Flash(r, "toast", "Beralih ke mode Pemberi Sambilan.")
	} else {
		inertia.Flash(r, "toast", "Beralih ke mode Pencari Sambilan.")
	}

	return web.Redirect(user.HomePath())
}
