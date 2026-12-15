package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var User = factory.New(func(fake *factory.Faker) models.User {
	return models.User{
		Name:            fake.Name(),
		Email:           fake.Unique().Email(),
		EmailVerifiedAt: new(fake.Now()),
		Password:        fake.Password(),
		ActiveMode:      models.ModeSeeker,
	}
})

func Unverified(_ *factory.Faker, user *models.User) {
	user.EmailVerifiedAt = nil
}

func AsEmployer(_ *factory.Faker, user *models.User) {
	user.ActiveMode = models.ModeEmployer
}

func AsSeeker(_ *factory.Faker, user *models.User) {
	user.ActiveMode = models.ModeSeeker
}

func AsSuperAdmin(_ *factory.Faker, user *models.User) {
	user.Role = models.RoleSuperAdmin
	user.ActiveMode = models.ModeEmployer
}
