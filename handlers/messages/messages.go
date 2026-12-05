package messages

import (
	"go.laravel.com/auth"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/actions"
	"app/models"
)

type StoreMessage struct {
	Body string `json:"body"`
}

func (f *StoreMessage) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Body, rule.Required, rule.Max(2000)),
	)
}

func Store(r *web.Request) *web.Response {
	conversation, err := model.FromRoute[models.Conversation](r, "conversation")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.AccessConversation(conversation.ID)); err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[StoreMessage]()
	if err != nil {
		return web.Fail(err)
	}

	if _, err := actions.SendMessage(r, &conversation, models.CurrentUser(r), form.Body); err != nil {
		return web.Fail(err)
	}

	return web.Back()
}

