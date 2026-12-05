package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var GigApplication = factory.New(func(_ *factory.Faker) models.GigApplication {
	return models.GigApplication{
		CoverNote: "Siap bekerja tepat waktu dan berpengalaman.",
		Status:    models.AppPending,
	}
}).For("gig", Gig).For("seeker", User)

