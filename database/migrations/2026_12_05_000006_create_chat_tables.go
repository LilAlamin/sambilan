package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createChatTables(ctx context.Context) error {
	err := schema.Create(ctx, "conversations", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("gig_application_id").Unique().References("gig_applications").CascadeOnDelete()
		table.Timestamp("last_message_at").Nullable()
		table.Timestamps()

		table.Index("last_message_at")
	})
	if err != nil {
		return err
	}

	err = schema.Create(ctx, "conversation_participants", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("conversation_id").Constrained().CascadeOnDelete()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.Timestamp("last_read_at").Nullable()
		table.Timestamps()

		table.Unique("conversation_id", "user_id")
		table.Index("user_id")
	})
	if err != nil {
		return err
	}

	return schema.Create(ctx, "messages", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("conversation_id").Constrained().CascadeOnDelete()
		table.ForeignID("sender_id").References("users").CascadeOnDelete()
		table.Text("body")
		table.Timestamps()

		table.Index("conversation_id", "created_at")
	})
}

