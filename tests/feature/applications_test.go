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

func TestSeekerCanApplyAndWithdrawApplication(t *testing.T) {
	client := tests.New(t)
	employer := client.Create(factories.User.State(factories.AsEmployer))
	seeker := client.Create(factories.User.State(factories.AsSeeker))
	gig := client.Create(factories.Gig.For("employer", employer))

	client.ActingAs(&seeker).
		Post(fmt.Sprintf("/gigs/%d/applications", gig.ID), url.Values{
			"cover_note":   {"Saya berpengalaman menjaga booth pameran selama 2 tahun."},
			"proposed_pay": {"175000"},
		}).
		AssertRedirect("/applications").
		AssertOK().
		AssertInertia("Applications/Index").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("applications", 1).Etc()
		})

	client.AssertDatabaseHas("gig_applications", db.Values{
		"gig_id":    gig.ID,
		"seeker_id": seeker.ID,
		"status":    models.AppPending,
	})

	appID := client.ActingAs(&seeker).Get("/applications").AssertOK().Prop[int64]("applications.0.id")

	client.ActingAs(&seeker).
		From(fmt.Sprintf("/gigs/%d", gig.ID)).
		Post(fmt.Sprintf("/gigs/%d/applications", gig.ID), url.Values{
			"cover_note": {"Mencoba melamar kedua kalinya ke gig yang sama."},
		}).
		AssertRedirectBackWithErrors("cover_note")

	other := client.Create(factories.User.State(factories.AsSeeker))
	client.ActingAs(&other).
		Delete(fmt.Sprintf("/applications/%d", appID)).
		AssertNotFound()

	client.ActingAs(&seeker).
		From("/applications").
		Delete(fmt.Sprintf("/applications/%d", appID)).
		AssertRedirect("/applications")

	client.AssertDatabaseMissing("gig_applications", db.Values{"id": appID})
}

func TestEmployerCannotApplyToOwnGigAndCannotApplyToClosedGig(t *testing.T) {
	client := tests.New(t)
	employer := client.Create(factories.User.State(factories.AsEmployer))
	seeker := client.Create(factories.User.State(factories.AsSeeker))
	openGig := client.Create(factories.Gig.For("employer", employer))
	closedGig := client.Create(factories.Gig.For("employer", employer).State(factories.ClosedGig))

	client.ActingAs(&employer).
		From(fmt.Sprintf("/gigs/%d", openGig.ID)).
		Post(fmt.Sprintf("/gigs/%d/applications", openGig.ID), url.Values{
			"cover_note": {"Mencoba melamar ke lowongan milik sendiri."},
		}).
		AssertRedirectBackWithErrors("cover_note")

	client.ActingAs(&seeker).
		From(fmt.Sprintf("/gigs/%d", closedGig.ID)).
		Post(fmt.Sprintf("/gigs/%d/applications", closedGig.ID), url.Values{
			"cover_note": {"Mencoba melamar ke lowongan yang sudah ditutup."},
		}).
		AssertRedirectBackWithErrors("cover_note")
}

func TestEmployerCanReviewAndAcceptApplicant(t *testing.T) {
	client := tests.New(t)
	employer := client.Create(factories.User.State(factories.AsEmployer))
	intruder := client.Create(factories.User.State(factories.AsEmployer))
	seeker := client.Create(factories.User.State(factories.AsSeeker))
	gig := client.Create(factories.Gig.For("employer", employer))
	app := client.Create(factories.GigApplication.For("gig", gig).For("seeker", seeker))

	client.ActingAs(&intruder).
		Patch(fmt.Sprintf("/employer/applications/%d", app.ID), url.Values{
			"status": {models.AppAccepted},
		}).
		AssertNotFound()

	client.ActingAs(&employer).
		From(fmt.Sprintf("/employer/gigs/%d", gig.ID)).
		Patch(fmt.Sprintf("/employer/applications/%d", app.ID), url.Values{
			"status":             {models.AppInterview},
			"interview_schedule": {"Sabtu, 7 Des • 14:00 WIB"},
			"interview_location": {"meet.google.com/sambilan-test"},
			"employer_note":      {"Siapkan portofolio singkat."},
		}).
		AssertRedirect(fmt.Sprintf("/employer/gigs/%d", gig.ID))

	client.AssertDatabaseHas("gig_applications", db.Values{
		"id":                 app.ID,
		"status":             models.AppInterview,
		"interview_schedule": "Sabtu, 7 Des • 14:00 WIB",
		"interview_location": "meet.google.com/sambilan-test",
		"employer_note":      "Siapkan portofolio singkat.",
	})

	client.ActingAs(&seeker).
		Get(fmt.Sprintf("/gigs/%d", gig.ID)).
		AssertOK().
		AssertInertia("Gigs/Show").
		AssertProp("myApplication.status", models.AppInterview).
		AssertProp("myApplication.interview_schedule", "Sabtu, 7 Des • 14:00 WIB")

	client.ActingAs(&employer).
		From(fmt.Sprintf("/employer/gigs/%d", gig.ID)).
		Patch(fmt.Sprintf("/employer/applications/%d", app.ID), url.Values{
			"status": {models.AppAccepted},
		}).
		AssertRedirect(fmt.Sprintf("/employer/gigs/%d", gig.ID))

	client.AssertDatabaseHas("gig_applications", db.Values{
		"id":     app.ID,
		"status": models.AppAccepted,
	})
}
