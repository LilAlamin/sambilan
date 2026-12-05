package factories

import (
	"strings"

	"go.laravel.com/factory"
	"go.laravel.com/str"

	"app/models"
)

var Category = factory.New(func(fake *factory.Faker) models.Category {
	name := fake.Unique().Word()

	return models.Category{
		Name: name,
		Slug: str.Slug(str.ASCII(name)) + "-" + strings.ToLower(str.Random(4)),
		Kind: "both",
	}
})

