package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000002_create_jobs_table", Run: createJobsTable},
	{Name: "2026_12_05_000001_add_profile_fields_to_users_table", Run: addProfileFieldsToUsersTable},
	{Name: "2026_12_05_000002_create_categories_table", Run: createCategoriesTable},
	{Name: "2026_12_05_000003_create_gigs_table", Run: createGigsTable},
	{Name: "2026_12_05_000004_create_gig_applications_table", Run: createGigApplicationsTable},
	{Name: "2026_12_05_000005_add_interview_fields_to_gig_applications_table", Run: addInterviewFieldsToGigApplicationsTable},
	{Name: "2026_12_05_000006_create_chat_tables", Run: createChatTables},
	{Name: "2026_12_15_000007_create_employer_profiles_table", Run: createEmployerProfilesTable},
	{Name: "2026_12_16_000008_add_role_and_suspension_to_users_table", Run: addRoleAndSuspensionToUsersTable},
	{Name: "2026_12_16_000009_add_moderation_to_gigs_table", Run: addModerationToGigsTable},
}
