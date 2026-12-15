package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addModerationToGigsTable(ctx context.Context) error {
	return schema.Alter(ctx, "gigs", func(table *schema.Blueprint) {
		table.Timestamp("moderated_at").Nullable()
		table.String("moderation_note").Length(255).Nullable()
	})
}
