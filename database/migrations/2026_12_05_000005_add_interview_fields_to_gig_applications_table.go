package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addInterviewFieldsToGigApplicationsTable(ctx context.Context) error {
	return schema.Alter(ctx, "gig_applications", func(table *schema.Blueprint) {
		table.String("interview_schedule").Length(150).Nullable()
		table.String("interview_location").Length(255).Nullable()
		table.Text("employer_note").Nullable()
		table.Timestamp("status_updated_at").Nullable()
	})
}
