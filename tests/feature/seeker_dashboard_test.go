package feature_test

import (
	"testing"

	"go.laravel.com/factory"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsCannotAccessSeekerDashboard(t *testing.T) {
	client := tests.New(t)

	client.Get("/dashboard").AssertRedirect("/login")
}

func TestEmployerVisitingDashboardIsRedirectedToEmployerDashboard(t *testing.T) {
	client := tests.New(t)
	employer := client.Create(factories.User.State(factories.AsEmployer))

	client.ActingAs(&employer).
		Get("/dashboard").
		AssertRedirect("/employer/dashboard")
}

func TestSeekerDashboardRendersStatsInterviewsAndRecommendations(t *testing.T) {
	client := tests.New(t)
	seeker := client.Create(factories.User.State(factories.AsSeeker))
	employer := client.Create(factories.User.State(factories.AsEmployer))
	category := client.Create(factories.Category)

	appliedInterviewGig := client.Create(factories.Gig.For("employer", employer).For("category", category))
	appliedAcceptedGig := client.Create(factories.Gig.For("employer", employer).For("category", category))
	recommendedGig := client.Create(factories.Gig.For("employer", employer).For("category", category))
	client.Create(factories.Gig.For("employer", seeker).For("category", category))
	client.Create(factories.Gig.For("employer", employer).For("category", category).State(factories.DraftGig))

	schedule := "Sabtu, 14:00 WIB"
	client.Create(factories.GigApplication.
		For("gig", appliedInterviewGig).
		For("seeker", seeker).
		State(func(_ *factory.Faker, a *models.GigApplication) {
			a.Status = models.AppInterview
			a.InterviewSchedule = &schedule
		}))

	client.Create(factories.GigApplication.
		For("gig", appliedAcceptedGig).
		For("seeker", seeker).
		State(func(_ *factory.Faker, a *models.GigApplication) {
			a.Status = models.AppAccepted
		}))

	client.ActingAs(&seeker).
		Get("/dashboard").
		AssertOK().
		AssertInertia("Seeker/Dashboard").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Equals("stats.total_applications", 2).
				Equals("stats.active_applications", 1).
				Equals("stats.interview_count", 1).
				Equals("stats.accepted_count", 1).
				Equals("stats.open_gigs_count", 3).
				Count("upcomingInterviews", 1).
				Count("recentApplications", 2).
				Count("recommendedGigs", 1).
				Equals("recommendedGigs.0.id", recommendedGig.ID).
				Count("recentConversations", 0).
				Etc()
		})
}
