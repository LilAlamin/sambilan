package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/model"
)

type Conversation struct {
	ID               int64      `json:"id"`
	GigApplicationID int64      `json:"gig_application_id"`
	LastMessageAt    *time.Time `json:"last_message_at"`
	CreatedAt        time.Time  `json:"created_at"`
	UpdatedAt        time.Time  `json:"updated_at"`

	GigApplication *GigApplication           `json:"gig_application,omitzero" model:"belongs_to"`
	Participants   []ConversationParticipant `json:"participants,omitzero" model:"has_many"`
	Messages       []Message                 `json:"messages,omitzero" model:"has_many"`
}

type ConversationParticipant struct {
	ID             int64      `json:"id"`
	ConversationID int64      `json:"conversation_id"`
	UserID         int64      `json:"user_id"`
	LastReadAt     *time.Time `json:"last_read_at"`
	CreatedAt      time.Time  `json:"created_at"`
	UpdatedAt      time.Time  `json:"updated_at"`

	Conversation *Conversation `json:"conversation,omitzero" model:"belongs_to"`
	User         *User         `json:"user,omitzero" model:"belongs_to"`
}

type Message struct {
	ID             int64     `json:"id"`
	ConversationID int64     `json:"conversation_id"`
	SenderID       int64     `json:"sender_id"`
	Body           string    `json:"body"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`

	Conversation *Conversation `json:"conversation,omitzero" model:"belongs_to"`
	Sender       *User         `json:"sender,omitzero" model:"belongs_to,foreign_key=sender_id"`
}

func AccessConversation(conversationID int64) auth.Ability[User] {
	return func(ctx context.Context, user *User) error {
		ok, err := model.Query[ConversationParticipant]().
			WhereEq("conversation_id", conversationID).
			WhereEq("user_id", user.ID).
			Exists(ctx)
		if err != nil {
			return err
		}
		if !ok {
			return auth.DenyAsNotFound()
		}

		return nil
	}
}

func OpenApplicationChat(app *GigApplication, gig *Gig) auth.Ability[User] {
	return func(_ context.Context, user *User) error {
		if user.ID != app.SeekerID && user.ID != gig.EmployerID {
			return auth.DenyAsNotFound()
		}

		return nil
	}
}

