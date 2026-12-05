package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createCategoriesTable(ctx context.Context) error {
	return schema.Create(ctx, "categories", func(table *schema.Blueprint) {
		table.ID()
		table.String("name").Length(100)
		table.String("slug").Length(120).Unique()
		table.String("kind").Length(20).Default("both")
		table.Timestamps()
	})
}

