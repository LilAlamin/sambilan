package feature_test

import (
	"testing"

	"go.laravel.com/webtest"

	"app/database/factories"
	"app/tests"
)

func TestTheWelcomePageRendersFeaturedGigsAndCategories(t *testing.T) {
	client := tests.New(t)
	category := client.Create(factories.Category)
	client.Create(factories.Gig.For("category", category))
	client.Create(factories.Gig.State(factories.DraftGig))

	client.Get("/").
		AssertOK().
		AssertInertia("Welcome").
		AssertProp("openGigsCount", 1).
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("featuredGigs", 1).
				Count("categories", 2).
				Etc()
		})
}
