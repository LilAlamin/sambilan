package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addRoleAndSuspensionToUsersTable(ctx context.Context) error {
	return schema.Alter(ctx, "users", func(table *schema.Blueprint) {
		table.String("role").Length(20).Default("user")
		table.Timestamp("suspended_at").Nullable()
		table.String("suspended_reason").Length(255).Nullable()

		table.Index("role")
		table.Index("suspended_at")
	})
}
