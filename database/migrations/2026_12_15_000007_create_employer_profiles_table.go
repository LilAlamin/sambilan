package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createEmployerProfilesTable(ctx context.Context) error {
	return schema.Create(ctx, "employer_profiles", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Unique().Constrained().CascadeOnDelete()
		table.String("business_name")
		table.String("business_type").Nullable()
		table.String("phone").Nullable()
		table.String("location").Nullable()
		table.String("website").Nullable()
		table.Text("description").Nullable()
		table.Timestamps()
	})
}
