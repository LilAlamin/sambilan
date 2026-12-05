package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addProfileFieldsToUsersTable(ctx context.Context) error {
	return schema.Alter(ctx, "users", func(table *schema.Blueprint) {
		table.String("active_mode").Length(20).Default("seeker")
		table.String("phone").Length(30).Nullable()
		table.String("location").Length(120).Nullable()
		table.Text("bio").Nullable()
		table.String("skills").Length(500).Nullable()
	})
}

