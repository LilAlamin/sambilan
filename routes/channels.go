package routes

import (
	"go.laravel.com/model"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/models"
)

func Channels(channel *routing.Channels) {
	channel.Private("conversations.{conversation}", conversationChannel)
}

func conversationChannel(r *web.Request, user *models.User) (bool, error) {
	conversation, err := model.FromRoute[models.Conversation](r, "conversation")
	if err != nil {
		return false, err
	}

	return model.Query[models.ConversationParticipant]().
		WhereEq("conversation_id", conversation.ID).
		WhereEq("user_id", user.ID).
		Exists(r)
}
