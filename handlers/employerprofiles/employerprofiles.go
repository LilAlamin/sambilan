package employerprofiles

import (
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UpdateEmployerProfile struct {
	BusinessName string  `json:"business_name"`
	BusinessType *string `json:"business_type"`
	Phone        *string `json:"phone"`
	Location     *string `json:"location"`
	Website      *string `json:"website"`
	Description  *string `json:"description"`
}

func (f *UpdateEmployerProfile) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.BusinessName, rule.Required, rule.Max(255)),
		rule.Field(&f.BusinessType, rule.Max(80)),
		rule.Field(&f.Phone, rule.Max(30)),
		rule.Field(&f.Location, rule.Max(150)),
		rule.Field(&f.Website, rule.Max(255)),
		rule.Field(&f.Description, rule.Max(1000)),
	)
}

func Update(r *web.Request) *web.Response {
	form, err := r.Validate[UpdateEmployerProfile]()
	if err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)

	values := db.Values{
		"business_name": form.BusinessName,
		"business_type": form.BusinessType,
		"phone":         form.Phone,
		"location":      form.Location,
		"website":       form.Website,
		"description":   form.Description,
	}

	existing, err := model.Query[models.EmployerProfile]().
		WhereEq("user_id", user.ID).
		Limit(1).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	if len(existing) == 0 {
		profile := &models.EmployerProfile{
			UserID:       user.ID,
			BusinessName: form.BusinessName,
			BusinessType: form.BusinessType,
			Phone:        form.Phone,
			Location:     form.Location,
			Website:      form.Website,
			Description:  form.Description,
		}
		if err := model.Create(r, profile); err != nil {
			return web.Fail(err)
		}
	} else {
		if err := model.Update(r, &existing[0], values); err != nil {
			return web.Fail(err)
		}
	}

	inertia.Flash(r, "toast", "Profil usaha berhasil diperbarui.")

	return web.Back()
}
