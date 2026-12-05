package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/broadcast"
	"go.laravel.com/broadcasttest"
	"go.laravel.com/db"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/events"
	"app/tests"
)

func TestSeekerAndEmployerCanChatAndBroadcastMessages(t *testing.T) {
	client := tests.New(t)
	broadcasts := broadcasttest.New(client)

	employer := client.Create(factories.User.State(factories.AsEmployer))
	seeker := client.Create(factories.User.State(factories.AsSeeker))
	intruder := client.Create(factories.User.State(factories.AsSeeker))
	gig := client.Create(factories.Gig.For("employer", employer))
	app := client.Create(factories.GigApplication.For("gig", gig).For("seeker", seeker))

	client.ActingAs(&intruder).
		Post(fmt.Sprintf("/applications/%d/chat", app.ID), nil).
		AssertNotFound()

	convID := client.ActingAs(&seeker).
		Post(fmt.Sprintf("/applications/%d/chat", app.ID), nil).
		AssertOK().
		AssertInertia("Chat/Show").
		Prop[int64]("conversation.id")

	client.ActingAs(&seeker).
		From(fmt.Sprintf("/chat/%d", convID)).
		Post(fmt.Sprintf("/chat/%d/messages", convID), url.Values{
			"body": {"Halo Kak, apakah masih butuh untuk shift Sabtu?"},
		}).
		AssertRedirect(fmt.Sprintf("/chat/%d", convID))

	client.AssertDatabaseHas("messages", db.Values{
		"conversation_id": convID,
		"sender_id":       seeker.ID,
		"body":            "Halo Kak, apakah masih butuh untuk shift Sabtu?",
	})

	expectedChannel := broadcast.Private(fmt.Sprintf("conversations.%d", convID))
	broadcasts.AssertBroadcasted(func(ev events.MessageSent, b broadcasttest.Broadcast) bool {
		return len(b.Channels) == 1 &&
			b.Channels[0] == expectedChannel &&
			ev.SenderID == seeker.ID &&
			ev.Body == "Halo Kak, apakah masih butuh untuk shift Sabtu?"
	})

	client.ActingAs(&employer).
		Get(fmt.Sprintf("/chat/%d", convID)).
		AssertOK().
		AssertInertia("Chat/Show").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("messages", 1).Etc()
		})

	client.ActingAs(&employer).
		Get("/chat").
		AssertOK().
		AssertInertia("Chat/Index").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("conversations", 1).Etc()
		})

	client.ActingAs(&intruder).Get(fmt.Sprintf("/chat/%d", convID)).AssertNotFound()
	client.ActingAs(&intruder).
		Post(fmt.Sprintf("/chat/%d/messages", convID), url.Values{"body": {"Intip"}}).
		AssertNotFound()
}

