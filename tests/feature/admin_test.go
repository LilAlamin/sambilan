package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestAdminRoutesRequireSuperAdminRole(t *testing.T) {
	client := tests.New(t)
	seeker := client.Create(factories.User.State(factories.AsSeeker))
	employer := client.Create(factories.User.State(factories.AsEmployer))

	client.Get("/admin/dashboard").AssertRedirect("/login")

	client.ActingAs(&seeker).Get("/admin/dashboard").AssertForbidden()
	client.ActingAs(&seeker).Get("/admin/users").AssertForbidden()
	client.ActingAs(&employer).Get("/admin/gigs").AssertForbidden()
	client.ActingAs(&employer).Get("/admin/categories").AssertForbidden()
}

func TestSuperAdminLoginAndDashboardOverview(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.AsSuperAdmin))
	employer := client.Create(factories.User.State(factories.AsEmployer))
	category := client.Create(factories.Category)
	client.Create(factories.Gig.For("employer", employer).For("category", category))

	client.Post("/login", url.Values{
		"email":    {admin.Email},
		"password": {"password"},
	}).AssertRedirect("/admin/dashboard").AssertAuthenticatedAs(&admin)

	client.ActingAs(&admin).
		Get("/dashboard").
		AssertRedirect("/admin/dashboard")

	client.ActingAs(&admin).
		Get("/admin/dashboard").
		AssertOK().
		AssertInertia("Admin/Dashboard").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Equals("stats.total_users", 2).
				Equals("stats.open_gigs", 1).
				Equals("stats.total_categories", 1).
				Count("recentGigs", 1).
				Etc()
		})
}

func TestSuperAdminCanSuspendAndUnsuspendUsers(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.AsSuperAdmin))
	otherAdmin := client.Create(factories.User.State(factories.AsSuperAdmin))
	employer := client.Create(factories.User.State(factories.AsEmployer))
	category := client.Create(factories.Category)
	gig := client.Create(factories.Gig.For("employer", employer).For("category", category))

	// Admin tidak bisa membekukan dirinya sendiri atau sesama Super Admin.
	client.ActingAs(&admin).
		From("/admin/users").
		Post(fmt.Sprintf("/admin/users/%d/suspension", admin.ID), url.Values{"reason": {"Test"}}).
		AssertRedirectBackWithErrors("reason")

	client.ActingAs(&admin).
		From("/admin/users").
		Post(fmt.Sprintf("/admin/users/%d/suspension", otherAdmin.ID), url.Values{"reason": {"Test"}}).
		AssertRedirectBackWithErrors("reason")

	// Bekukan akun employer.
	client.ActingAs(&admin).
		From("/admin/users").
		Post(fmt.Sprintf("/admin/users/%d/suspension", employer.ID), url.Values{
			"reason": {"Terindikasi pungutan biaya admin."},
		}).
		AssertRedirect("/admin/users")

	// Lowongan milik akun yang dibekukan otomatis disembunyikan dari publik.
	client.Get("/gigs").
		AssertOK().
		AssertInertia("Gigs/Index").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("gigs", 0).Etc()
		})
	client.Get(fmt.Sprintf("/gigs/%d", gig.ID)).AssertNotFound()

	// Akun yang dibekukan tidak bisa login.
	client.From("/login").
		Post("/login", url.Values{
			"email":    {employer.Email},
			"password": {"password"},
		}).
		AssertRedirectBackWithErrors("email").
		AssertGuest()

	// Aktifkan kembali akun employer.
	client.ActingAs(&admin).
		From("/admin/users").
		Delete(fmt.Sprintf("/admin/users/%d/suspension", employer.ID)).
		AssertRedirect("/admin/users")

	// Setelah diaktifkan kembali, lowongan muncul lagi dan user bisa login.
	client.Get("/gigs").
		AssertOK().
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Count("gigs", 1).Etc()
		})
	client.Post("/login", url.Values{
		"email":    {employer.Email},
		"password": {"password"},
	}).AssertRedirect("/employer/dashboard").AssertAuthenticated()
}

func TestSuperAdminCanTakedownRestoreAndDeleteGigs(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.AsSuperAdmin))
	employer := client.Create(factories.User.State(factories.AsEmployer))
	category := client.Create(factories.Category)
	gig := client.Create(factories.Gig.For("employer", employer).For("category", category))

	client.ActingAs(&admin).
		From("/admin/gigs").
		Patch(fmt.Sprintf("/admin/gigs/%d", gig.ID), url.Values{
			"status":          {models.GigTakenDown},
			"moderation_note": {"Melanggar ketentuan platform."},
		}).
		AssertRedirect("/admin/gigs")

	client.AssertDatabaseHas("gigs", db.Values{
		"id":              gig.ID,
		"status":          models.GigTakenDown,
		"moderation_note": "Melanggar ketentuan platform.",
	})

	// Pemberi sambilan tidak boleh membuka kembali lowongan yang sudah ditakedown admin.
	client.ActingAs(&employer).
		From(fmt.Sprintf("/employer/gigs/%d/edit", gig.ID)).
		Patch(fmt.Sprintf("/employer/gigs/%d", gig.ID), url.Values{
			"category_id": {fmt.Sprintf("%d", category.ID)},
			"title":       {gig.Title},
			"description": {gig.Description},
			"work_type":   {gig.WorkType},
			"location":    {"Surakarta"},
			"pay_type":    {gig.PayType},
			"budget_min":  {fmt.Sprintf("%d", gig.BudgetMin)},
			"slots":       {"1"},
			"status":      {models.GigOpen},
		}).
		AssertRedirectBackWithErrors("status")

	// Publik tidak bisa melihat lowongan yang ditakedown.
	client.Get(fmt.Sprintf("/gigs/%d", gig.ID)).AssertNotFound()

	// Admin bisa memulihkan kembali.
	client.ActingAs(&admin).
		From("/admin/gigs").
		Patch(fmt.Sprintf("/admin/gigs/%d", gig.ID), url.Values{
			"status": {models.GigOpen},
		}).
		AssertRedirect("/admin/gigs")

	client.AssertDatabaseHas("gigs", db.Values{
		"id":     gig.ID,
		"status": models.GigOpen,
	})

	// Admin bisa menghapus permanen lowongan spam.
	client.ActingAs(&admin).
		From("/admin/gigs").
		Delete(fmt.Sprintf("/admin/gigs/%d", gig.ID)).
		AssertRedirect("/admin/gigs")

	client.AssertDatabaseMissing("gigs", db.Values{"id": gig.ID})
}

func TestSuperAdminCanManageCategoriesSafely(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.AsSuperAdmin))
	employer := client.Create(factories.User.State(factories.AsEmployer))
	usedCategory := client.Create(factories.Category)
	client.Create(factories.Gig.For("employer", employer).For("category", usedCategory))

	// Tambah kategori baru.
	client.ActingAs(&admin).
		From("/admin/categories").
		Post("/admin/categories", url.Values{
			"name": {"MC & Host Live"},
			"kind": {"both"},
		}).
		AssertRedirect("/admin/categories")

	client.AssertDatabaseHas("categories", db.Values{
		"name": "MC & Host Live",
		"slug": "mc-host-live",
		"kind": "both",
	})

	// Kategori yang masih dipakai lowongan tidak boleh dihapus.
	client.ActingAs(&admin).
		From("/admin/categories").
		Delete(fmt.Sprintf("/admin/categories/%d", usedCategory.ID)).
		AssertRedirectBackWithErrors("category")

	client.AssertDatabaseHas("categories", db.Values{"id": usedCategory.ID})

	// Edit & hapus kategori kosong.
	emptyCategory := client.Create(factories.Category)
	client.ActingAs(&admin).
		From("/admin/categories").
		Patch(fmt.Sprintf("/admin/categories/%d", emptyCategory.ID), url.Values{
			"name": {"Cleaning & Rumah Tangga"},
			"kind": {"local"},
		}).
		AssertRedirect("/admin/categories")

	client.AssertDatabaseHas("categories", db.Values{
		"id":   emptyCategory.ID,
		"name": "Cleaning & Rumah Tangga",
		"slug": "cleaning-rumah-tangga",
		"kind": "local",
	})

	client.ActingAs(&admin).
		From("/admin/categories").
		Delete(fmt.Sprintf("/admin/categories/%d", emptyCategory.ID)).
		AssertRedirect("/admin/categories")

	client.AssertDatabaseMissing("categories", db.Values{"id": emptyCategory.ID})
}
