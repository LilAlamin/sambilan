package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createGigsTable(ctx context.Context) error {
	return schema.Create(ctx, "gigs", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("employer_id").References("users").CascadeOnDelete()
		table.ForeignID("category_id").Constrained().RestrictOnDelete()
		table.String("title")
		table.String("slug").Unique()
		table.Text("description")
		table.String("work_type").Length(20).Default("onsite")
		table.String("location").Length(150).Nullable()
		table.String("schedule_note").Length(150).Nullable()
		table.String("pay_type").Length(20).Default("daily")
		table.BigInteger("budget_min")
		table.BigInteger("budget_max").Nullable()
		table.Integer("slots").Default(1)
		table.String("status").Length(20).Default("open")
		table.Timestamp("published_at").Nullable()
		table.Timestamps()

		table.Index("status", "published_at")
		table.Index("employer_id", "status")
		table.Index("category_id", "status")
	})
}

