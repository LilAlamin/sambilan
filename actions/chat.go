package actions

import (
	"context"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/event"
	"go.laravel.com/model"

	"app/events"
	"app/models"
)

func FindOrCreateApplicationConversation(ctx context.Context, app *models.GigApplication, gig *models.Gig) (models.Conversation, error) {
	conversation, _, err := model.FirstOrCreate[models.Conversation](ctx,
		db.Values{"gig_application_id": app.ID},
		nil,
	)
	if err != nil {
		return models.Conversation{}, err
	}

	participantIDs := []int64{gig.EmployerID, app.SeekerID}
	for _, userID := range participantIDs {
		_, _, err := model.FirstOrCreate[models.ConversationParticipant](ctx,
			db.Values{
				"conversation_id": conversation.ID,
				"user_id":         userID,
			},
			nil,
		)
		if err != nil {
			return models.Conversation{}, err
		}
	}

	return conversation, nil
}

func SendMessage(ctx context.Context, conversation *models.Conversation, sender *models.User, body string) (models.Message, error) {
	now := date.Now(ctx)
	message := models.Message{
		ConversationID: conversation.ID,
		SenderID:       sender.ID,
		Body:           body,
	}

	if err := model.Create(ctx, &message); err != nil {
		return models.Message{}, err
	}

	if err := model.Update(ctx, conversation, db.Values{"last_message_at": now}); err != nil {
		return models.Message{}, err
	}

	if err := MarkConversationRead(ctx, conversation.ID, sender.ID); err != nil {
		return models.Message{}, err
	}

	_ = event.Dispatch(ctx, events.MessageSent{
		ID:             message.ID,
		ConversationID: message.ConversationID,
		SenderID:       message.SenderID,
		SenderName:     sender.Name,
		Body:           message.Body,
		CreatedAt:      message.CreatedAt,
	})

	return message, nil
}

func MarkConversationRead(ctx context.Context, conversationID int64, userID int64) error {
	_, err := model.Query[models.ConversationParticipant]().
		WhereEq("conversation_id", conversationID).
		WhereEq("user_id", userID).
		Update(ctx, db.Values{"last_read_at": date.Now(ctx)})

	return err
}

