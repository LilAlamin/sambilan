package feature_test

import (
	"testing"

	"app/database/factories"
	"app/tests"
)

func TestPublicGuestPagesRenderCleanly(t *testing.T) {
	client := tests.New(t)
	category := client.Create(factories.Category)
	client.Create(factories.Gig.For("category", category))

	client.Get("/cara-kerja").
		AssertOK().
		AssertInertia("Public/HowItWorks")

	client.Get("/untuk-pemberi-gig").
		AssertOK().
		AssertInertia("Public/ForEmployers").
		AssertProp("openGigsCount", 1)

	client.Get("/bantuan").
		AssertOK().
		AssertInertia("Public/Help")

	client.Get("/tentang").
		AssertOK().
		AssertInertia("Public/About").
		AssertProp("openGigsCount", 1)

	client.Get("/syarat-ketentuan").
		AssertOK().
		AssertInertia("Public/Terms")

	client.Get("/kebijakan-privasi").
		AssertOK().
		AssertInertia("Public/Privacy")
}
