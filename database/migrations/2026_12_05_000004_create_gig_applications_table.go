package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createGigApplicationsTable(ctx context.Context) error {
	return schema.Create(ctx, "gig_applications", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("gig_id").Constrained().CascadeOnDelete()
		table.ForeignID("seeker_id").References("users").CascadeOnDelete()
		table.Text("cover_note")
		table.BigInteger("proposed_pay").Nullable()
		table.String("status").Length(20).Default("pending")
		table.Timestamps()

		table.Unique("gig_id", "seeker_id")
		table.Index("seeker_id", "created_at")
		table.Index("gig_id", "status")
	})
}

