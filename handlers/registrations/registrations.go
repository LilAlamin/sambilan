package registrations

import (
	"go.laravel.com/auth"
	"go.laravel.com/hash"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type SignUp struct {
	Name       string `json:"name"`
	Email      string `json:"email" transform:"lowercase"`
	Password   string `json:"password"`
	ActiveMode string `json:"active_mode"`
}

func (f *SignUp) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255), model.Unique[models.User]()),
		rule.Field(&f.Password, rule.Required, rule.Min(8), hash.Password),
		rule.Field(&f.ActiveMode, rule.Required, rule.In(models.ModeSeeker, models.ModeEmployer)),
	)
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("Auth/Register")
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[SignUp]()
	if err != nil {
		return web.Fail(err)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	user := models.User{
		Name:       form.Name,
		Email:      form.Email,
		Password:   hashed,
		ActiveMode: form.ActiveMode,
	}
	if err := model.Create(r, &user); err != nil {
		return web.Fail(err)
	}

	if err := auth.Login(r, &user, true); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Selamat datang di Sambilan!")

	return web.Redirect(user.HomePath())
}

