package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestPublicGigsListingFiltersOpenGigsOnly(t *testing.T) {
	client := tests.New(t)
	catBarista := client.Create(factories.Category, func(c *models.Category) {
		c.Name = "F&B"
		c.Slug = "fnb"
	})
	catDesign := client.Create(factories.Category, func(c *models.Category) {
		c.Name = "Desain"
		c.Slug = "desain"
	})

	client.Create(factories.Gig.For("category", catBarista), func(g *models.Gig) {
		g.Title = "Barista Shift Sore"
		g.WorkType = models.WorkOnsite
		g.Status = models.GigOpen
	})
	client.Create(factories.Gig.For("category", catDesign), func(g *models.Gig) {
		g.Title = "Desain Poster Event"
		g.WorkType = models.WorkRemote
		g.Location = nil
		g.Status = models.GigOpen
	})
	client.Create(factories.Gig.For("category", catBarista).State(factories.DraftGig), func(g *models.Gig) {
		g.Title = "Draft Barista Rahasia"
	})

	client.Get("/gigs").
		AssertOK().
		AssertInertia("Gigs/Index").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("gigs", 2).Etc()
		})

	client.Get("/gigs?work_type=remote&category=desain&q=Poster").
		AssertOK().
		AssertInertia("Gigs/Index").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("gigs", 1).
				First("gigs", func(gig *webtest.JSON) {
					gig.Equals("title", "Desain Poster Event").Etc()
				}).
				Etc()
		})
}

func TestGuestCannotAccessEmployerGigManagement(t *testing.T) {
	client := tests.New(t)

	client.Get("/employer/gigs/create").AssertRedirect("/login")
}

func TestEmployerCanCreateUpdateAndDeleteGig(t *testing.T) {
	client := tests.New(t)
	employer := client.Create(factories.User.State(factories.AsEmployer))
	category := client.Create(factories.Category)

	client.ActingAs(&employer).
		From("/employer/gigs/create").
		Post("/employer/gigs", url.Values{
			"category_id": {fmt.Sprint(category.ID)},
			"title":       {"Kru Event Pameran"},
			"description": {"Membantu registrasi tamu dan menjaga booth selama pameran berlangsung."},
			"work_type":   {models.WorkOnsite},
			"location":    {""},
			"pay_type":    {models.PayDaily},
			"budget_min":  {"150000"},
			"slots":       {"2"},
			"status":      {models.GigOpen},
		}).
		AssertRedirectBackWithErrors("location")

	client.ActingAs(&employer).
		Post("/employer/gigs", url.Values{
			"category_id":   {fmt.Sprint(category.ID)},
			"title":         {"Kru Event Pameran"},
			"description":   {"Membantu registrasi tamu dan menjaga booth selama pameran berlangsung."},
			"work_type":     {models.WorkOnsite},
			"location":      {"Jakarta Selatan"},
			"schedule_note": {"Sabtu, 09:00-17:00"},
			"pay_type":      {models.PayDaily},
			"budget_min":    {"150000"},
			"budget_max":    {"200000"},
			"slots":         {"3"},
			"status":        {models.GigOpen},
		}).
		AssertOK().
		AssertInertia("Employer/Gigs/Show").
		AssertProp("gig.title", "Kru Event Pameran")

	client.AssertDatabaseHas("gigs", db.Values{
		"employer_id": employer.ID,
		"title":       "Kru Event Pameran",
		"status":      models.GigOpen,
	})

	gigID := client.ActingAs(&employer).Get("/employer/gigs").AssertOK().Prop[int64]("gigs.0.id")

	client.ActingAs(&employer).
		Patch(fmt.Sprintf("/employer/gigs/%d", gigID), url.Values{
			"category_id": {fmt.Sprint(category.ID)},
			"title":       {"Kru Event Pameran (Updated)"},
			"description": {"Membantu registrasi tamu, scan tiket QR, dan menjaga booth pameran."},
			"work_type":   {models.WorkOnsite},
			"location":    {"BSD, Tangerang"},
			"pay_type":    {models.PayDaily},
			"budget_min":  {"175000"},
			"slots":       {"4"},
			"status":      {models.GigClosed},
		}).
		AssertRedirect(fmt.Sprintf("/employer/gigs/%d", gigID))

	client.AssertDatabaseHas("gigs", db.Values{
		"id":     gigID,
		"title":  "Kru Event Pameran (Updated)",
		"status": models.GigClosed,
	})

	client.ActingAs(&employer).
		Delete(fmt.Sprintf("/employer/gigs/%d", gigID)).
		AssertRedirect("/employer/gigs")

	client.AssertDatabaseMissing("gigs", db.Values{"id": gigID})
}

func TestOtherUsersCannotManageSomeoneElsesGig(t *testing.T) {
	client := tests.New(t)
	owner := client.Create(factories.User.State(factories.AsEmployer))
	intruder := client.Create(factories.User.State(factories.AsEmployer))
	gig := client.Create(factories.Gig.For("employer", owner))

	client.ActingAs(&intruder).Get(fmt.Sprintf("/employer/gigs/%d", gig.ID)).AssertNotFound()
	client.ActingAs(&intruder).Get(fmt.Sprintf("/employer/gigs/%d/edit", gig.ID)).AssertNotFound()
	client.ActingAs(&intruder).Delete(fmt.Sprintf("/employer/gigs/%d", gig.ID)).AssertNotFound()
}
