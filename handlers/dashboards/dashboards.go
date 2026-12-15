package dashboards

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	if user.IsSuperAdmin() {
		return web.Redirect("/admin/dashboard")
	}
	if user.ActiveMode == models.ModeEmployer {
		return web.Redirect("/employer/dashboard")
	}

	totalApplications, err := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	activeApplications, err := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		WhereIn("status", []string{models.AppPending, models.AppShortlisted, models.AppInterview}).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	interviewCount, err := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		WhereEq("status", models.AppInterview).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	acceptedCount, err := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		WhereEq("status", models.AppAccepted).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	openGigsCount, err := model.Query[models.Gig]().
		Scope(models.OpenGigs).
		WhereNe("employer_id", user.ID).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	upcomingInterviews, err := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		WhereEq("status", models.AppInterview).
		With("gig.category", "gig.employer.employer_profile").
		Latest("status_updated_at").
		OrderByDesc("id").
		Limit(3).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	recentApplications, err := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		With("gig.category", "gig.employer.employer_profile").
		Latest("updated_at").
		OrderByDesc("id").
		Limit(4).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	appliedGigIDs := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		Select("gig_id")

	recommendedGigs, err := model.Query[models.Gig]().
		Scope(models.OpenGigs).
		WhereNe("employer_id", user.ID).
		WhereNotIn("id", appliedGigIDs).
		With("category", "employer.employer_profile").
		WithCount("applications").
		Latest("published_at").
		OrderByDesc("id").
		Limit(4).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	myConvIDs := model.Query[models.ConversationParticipant]().
		WhereEq("user_id", user.ID).
		Select("conversation_id")

	seekerAppIDs := model.Query[models.GigApplication]().
		WhereEq("seeker_id", user.ID).
		Select("id")

	recentConversations, err := model.Query[models.Conversation]().
		WhereIn("id", myConvIDs).
		WhereIn("gig_application_id", seekerAppIDs).
		With("gig_application.gig", "participants.user").
		WithQuery("messages", func(q *model.Builder[models.Message]) *model.Builder[models.Message] {
			return q.With("sender").OrderByDesc("id").Limit(1)
		}).
		Latest("last_message_at").
		OrderByDesc("id").
		Limit(3).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Seeker/Dashboard", inertia.Props{
		"stats": map[string]int{
			"total_applications":  totalApplications,
			"active_applications": activeApplications,
			"interview_count":     interviewCount,
			"accepted_count":      acceptedCount,
			"open_gigs_count":     openGigsCount,
		},
		"upcomingInterviews":  upcomingInterviews,
		"recentApplications":  recentApplications,
		"recommendedGigs":     recommendedGigs,
		"recentConversations": recentConversations,
	})
}
