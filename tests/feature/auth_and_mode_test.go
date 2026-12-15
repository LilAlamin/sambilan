package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestUsersCanRegisterInEitherMode(t *testing.T) {
	client := tests.New(t)

	client.Post("/register", url.Values{
		"name":        {"Budi Santoso"},
		"email":       {"Budi@Sambilan.id"},
		"password":    {"rahasia123"},
		"active_mode": {models.ModeSeeker},
	}).AssertRedirect("/dashboard").AssertAuthenticated()

	client.AssertDatabaseHas("users", db.Values{
		"email":       "budi@sambilan.id",
		"active_mode": models.ModeSeeker,
	})

	employerClient := tests.New(t)
	employerClient.Post("/register", url.Values{
		"name":        {"Dina Usaha"},
		"email":       {"dina@sambilan.id"},
		"password":    {"rahasia123"},
		"active_mode": {models.ModeEmployer},
	}).AssertRedirect("/employer/dashboard").AssertAuthenticated()

	employerClient.AssertDatabaseHas("users", db.Values{
		"email":       "dina@sambilan.id",
		"active_mode": models.ModeEmployer,
	})
}

func TestUsersCanLoginSwitchModeUpdateProfileAndLogout(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
	}).AssertRedirect("/dashboard").AssertAuthenticatedAs(&user)

	client.Post("/mode-switches", url.Values{
		"mode": {models.ModeEmployer},
	}).AssertRedirect("/employer/dashboard")

	client.AssertDatabaseHas("users", db.Values{
		"id":          user.ID,
		"active_mode": models.ModeEmployer,
	})

	client.From("/profile").Patch("/profile", url.Values{
		"name":     {"Nama Baru"},
		"phone":    {"08123456789"},
		"location": {"Yogyakarta"},
		"skills":   {"Barista, Fotografi"},
		"bio":      {"Siap kerja weekend."},
	}).AssertRedirect("/profile")

	client.AssertDatabaseHas("users", db.Values{
		"id":       user.ID,
		"name":     "Nama Baru",
		"location": "Yogyakarta",
	})

	client.Post("/logout", nil).AssertRedirect("/").AssertGuest()
}

func TestLoginRejectsWrongPassword(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.From("/login").Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"salah-banget"},
	}).AssertRedirectBackWithErrors("email").AssertGuest()
}

func TestEmployerCanCreateAndUpdateSeparateEmployerProfile(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User.State(factories.AsEmployer))

	// Buat profil usaha baru tanpa menimpa data profil pencari sambilan di tabel users.
	client.ActingAs(&user).
		From("/profile").
		Patch("/employer/profile", url.Values{
			"business_name": {"Kopi Senja Solo"},
			"business_type": {"F&B / Kuliner"},
			"phone":         {"081234567899"},
			"location":      {"Laweyan, Surakarta"},
			"website":       {"https://instagram.com/kopisenjasolo"},
			"description":   {"Kedai kopi lokal yang sering butuh barista weekend."},
		}).
		AssertRedirect("/profile")

	client.AssertDatabaseHas("employer_profiles", db.Values{
		"user_id":       user.ID,
		"business_name": "Kopi Senja Solo",
		"business_type": "F&B / Kuliner",
		"location":      "Laweyan, Surakarta",
	})

	// Update profil usaha yang sudah ada (upsert).
	client.ActingAs(&user).
		From("/profile").
		Patch("/employer/profile", url.Values{
			"business_name": {"Kopi Senja & Roastery"},
			"business_type": {"F&B / Kuliner"},
			"location":      {"Banjarsari, Surakarta"},
		}).
		AssertRedirect("/profile")

	client.AssertDatabaseHas("employer_profiles", db.Values{
		"user_id":       user.ID,
		"business_name": "Kopi Senja & Roastery",
		"location":      "Banjarsari, Surakarta",
	})

	client.ActingAs(&user).
		Get("/profile").
		AssertOK().
		AssertInertia("Profile/Edit").
		AssertInertiaMatches(func(props *webtest.JSON) {
			props.Equals("employerProfile.business_name", "Kopi Senja & Roastery").
				Equals("profile.name", user.Name).
				Etc()
		})
}
