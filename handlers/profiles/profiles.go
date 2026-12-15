package profiles

import (
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UpdateProfile struct {
	Name     string  `json:"name"`
	Phone    *string `json:"phone"`
	Location *string `json:"location"`
	Bio      *string `json:"bio"`
	Skills   *string `json:"skills"`
}

func (f *UpdateProfile) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Phone, rule.Max(30)),
		rule.Field(&f.Location, rule.Max(120)),
		rule.Field(&f.Bio, rule.Max(1000)),
		rule.Field(&f.Skills, rule.Max(500)),
	)
}

func Edit(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	employerProfiles, err := model.Query[models.EmployerProfile]().
		WhereEq("user_id", user.ID).
		Limit(1).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	var employerProfile *models.EmployerProfile
	if len(employerProfiles) > 0 {
		employerProfile = &employerProfiles[0]
	}

	return inertia.Render("Profile/Edit", inertia.Props{
		"profile":         user,
		"employerProfile": employerProfile,
	})
}

func Update(r *web.Request) *web.Response {
	form, err := r.Validate[UpdateProfile]()
	if err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	if err := model.Update(r, user, db.Values{
		"name":     form.Name,
		"phone":    form.Phone,
		"location": form.Location,
		"bio":      form.Bio,
		"skills":   form.Skills,
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Profil berhasil diperbarui.")

	return web.Back()
}
