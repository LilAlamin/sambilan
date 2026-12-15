package adminusersuspensions

import (
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type SuspendUser struct {
	Reason *string `json:"reason"`
}

func (f *SuspendUser) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Reason, rule.Max(255)),
	)
}

func Store(r *web.Request) *web.Response {
	target, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	admin := models.CurrentUser(r)
	if target.ID == admin.ID {
		return web.Invalid("reason", "Kamu tidak dapat membekukan akunmu sendiri.")
	}
	if target.IsSuperAdmin() {
		return web.Invalid("reason", "Akun Super Admin tidak dapat dibekukan.")
	}

	form, err := r.Validate[SuspendUser]()
	if err != nil {
		return web.Fail(err)
	}

	var reason *string
	if form.Reason != nil {
		trimmed := strings.TrimSpace(*form.Reason)
		if trimmed != "" {
			reason = &trimmed
		}
	}

	now := date.Now(r)
	if err := model.Update(r, &target, db.Values{
		"suspended_at":     now,
		"suspended_reason": reason,
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Akun "+target.Name+" berhasil dibekukan.")

	return web.Back()
}

func Destroy(r *web.Request) *web.Response {
	target, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &target, db.Values{
		"suspended_at":     nil,
		"suspended_reason": nil,
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Akun "+target.Name+" diaktifkan kembali.")

	return web.Back()
}
