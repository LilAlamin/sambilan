package conversations

import (
	"go.laravel.com/auth"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/actions"
	"app/models"
)

func Index(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	myConvIDs := model.Query[models.ConversationParticipant]().
		WhereEq("user_id", user.ID).
		Select("conversation_id")

	var modeAppIDs *db.Query
	if user.ActiveMode == models.ModeEmployer {
		employerGigIDs := model.Query[models.Gig]().
			WhereEq("employer_id", user.ID).
			Select("id")
		modeAppIDs = model.Query[models.GigApplication]().
			WhereIn("gig_id", employerGigIDs).
			Select("id")
	} else {
		modeAppIDs = model.Query[models.GigApplication]().
			WhereEq("seeker_id", user.ID).
			Select("id")
	}

	conversations, err := model.Query[models.Conversation]().
		WhereIn("id", myConvIDs).
		WhereIn("gig_application_id", modeAppIDs).
		With("gig_application.gig", "participants.user").
		WithQuery("messages", func(q *model.Builder[models.Message]) *model.Builder[models.Message] {
			return q.With("sender").OrderByDesc("id").Limit(1)
		}).
		Latest("last_message_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Chat/Index", inertia.Props{
		"conversations": conversations,
	})
}

func Store(r *web.Request) *web.Response {
	app, err := model.FromRoute[models.GigApplication](r, "application")
	if err != nil {
		return web.Fail(err)
	}

	gig, err := model.Find[models.Gig](r, app.GigID)
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.OpenApplicationChat(&app, &gig)); err != nil {
		return web.Fail(err)
	}

	conversation, err := actions.FindOrCreateApplicationConversation(r, &app, &gig)
	if err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("chat.show", "conversation", conversation.ID)
}

func Show(r *web.Request) *web.Response {
	conversation, err := model.Query[models.Conversation]().
		With("gig_application.gig", "participants.user").
		FromRoute(r, "conversation")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.AccessConversation(conversation.ID)); err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	if err := actions.MarkConversationRead(r, conversation.ID, user.ID); err != nil {
		return web.Fail(err)
	}

	messages, err := model.Query[models.Message]().
		WhereEq("conversation_id", conversation.ID).
		With("sender").
		OrderBy("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Chat/Show", inertia.Props{
		"conversation": conversation,
		"messages":     messages,
	})
}
