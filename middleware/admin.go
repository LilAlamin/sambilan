package middleware

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/models"
)

type RequireAdmin struct{}

func (RequireAdmin) Handle(r *web.Request, next web.Next) *web.Response {
	user := models.CurrentUser(r)
	if !user.IsSuperAdmin() {
		return web.Abort(http.StatusForbidden)
	}

	return next(r)
}

type RejectSuspended struct{}

func (RejectSuspended) Handle(r *web.Request, next web.Next) *web.Response {
	user := models.CurrentUser(r)
	if user.IsSuspended() {
		reason := "Akun kamu sedang dibekukan oleh admin Sambilan."
		if user.SuspendedReason != nil && *user.SuspendedReason != "" {
			reason = "Akun kamu dibekukan: " + *user.SuspendedReason
		}

		_ = auth.Logout(r)
		inertia.ClearHistory(r)
		inertia.Flash(r, "toast", reason)

		return web.Redirect("/login")
	}

	return next(r)
}
