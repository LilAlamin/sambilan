package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/admincategories"
	"app/handlers/admindashboard"
	"app/handlers/admingigs"
	"app/handlers/adminusers"
	"app/handlers/adminusersuspensions"
	"app/handlers/applications"
	"app/handlers/conversations"
	"app/handlers/dashboards"
	"app/handlers/employerapplications"
	"app/handlers/employerdashboard"
	"app/handlers/employergigs"
	"app/handlers/employerprofiles"
	"app/handlers/gigs"
	"app/handlers/messages"
	"app/handlers/modeswitches"
	"app/handlers/pages"
	"app/handlers/profiles"
	"app/handlers/registrations"
	"app/handlers/sessions"
	"app/handlers/welcome"
	appmiddleware "app/middleware"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show).Name("home")
	route.Get("/gigs", gigs.Index).Name("gigs.index")
	route.Get("/gigs/{gig}", gigs.Show).Name("gigs.show")
	route.Get("/cara-kerja", pages.HowItWorks).Name("pages.how-it-works")
	route.Get("/untuk-pemberi-gig", pages.ForEmployers).Name("pages.for-employers")
	route.Get("/bantuan", pages.Help).Name("pages.help")
	route.Get("/tentang", pages.About).Name("pages.about")
	route.Get("/syarat-ketentuan", pages.Terms).Name("pages.terms")
	route.Get("/kebijakan-privasi", pages.Privacy).Name("pages.privacy")

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/login", sessions.Create).Name("login")
		route.Post("/login", sessions.Store)
		route.Get("/register", registrations.Create).Name("register")
		route.Post("/register", registrations.Store)
	})

	route.Middleware(auth.Authenticate{}, appmiddleware.RejectSuspended{}).Group(func(route *routing.Router) {
		route.Post("/logout", sessions.Destroy).Name("logout")
		route.Get("/dashboard", dashboards.Show).Name("dashboard")
		route.Post("/mode-switches", modeswitches.Store).Name("mode.switch")

		route.Get("/profile", profiles.Edit).Name("profile.edit")
		route.Patch("/profile", profiles.Update).Name("profile.update")
		route.Patch("/employer/profile", employerprofiles.Update).Name("employer.profile.update")

		route.Get("/applications", applications.Index).Name("applications.index")
		route.Post("/gigs/{gig}/applications", applications.Store).Name("applications.store")
		route.Delete("/applications/{application}", applications.Destroy).Name("applications.destroy")

		route.Get("/employer/dashboard", employerdashboard.Show).Name("employer.dashboard")
		route.Get("/employer/gigs", employergigs.Index).Name("employer.gigs.index")
		route.Get("/employer/gigs/create", employergigs.Create).Name("employer.gigs.create")
		route.Post("/employer/gigs", employergigs.Store).Name("employer.gigs.store")
		route.Get("/employer/gigs/{gig}", employergigs.Show).Name("employer.gigs.show")
		route.Get("/employer/gigs/{gig}/edit", employergigs.Edit).Name("employer.gigs.edit")
		route.Patch("/employer/gigs/{gig}", employergigs.Update).Name("employer.gigs.update")
		route.Delete("/employer/gigs/{gig}", employergigs.Destroy).Name("employer.gigs.destroy")

		route.Patch("/employer/applications/{application}", employerapplications.Update).Name("employer.applications.update")

		route.Get("/chat", conversations.Index).Name("chat.index")
		route.Post("/applications/{application}/chat", conversations.Store).Name("applications.chat.store")
		route.Get("/chat/{conversation}", conversations.Show).Name("chat.show")
		route.Post("/chat/{conversation}/messages", messages.Store).Name("chat.messages.store")

		route.Middleware(appmiddleware.RequireAdmin{}).Group(func(route *routing.Router) {
			route.Get("/admin/dashboard", admindashboard.Show).Name("admin.dashboard")
			route.Get("/admin/users", adminusers.Index).Name("admin.users.index")
			route.Post("/admin/users/{user}/suspension", adminusersuspensions.Store).Name("admin.users.suspend")
			route.Delete("/admin/users/{user}/suspension", adminusersuspensions.Destroy).Name("admin.users.unsuspend")

			route.Get("/admin/gigs", admingigs.Index).Name("admin.gigs.index")
			route.Patch("/admin/gigs/{gig}", admingigs.Update).Name("admin.gigs.update")
			route.Delete("/admin/gigs/{gig}", admingigs.Destroy).Name("admin.gigs.destroy")

			route.Get("/admin/categories", admincategories.Index).Name("admin.categories.index")
			route.Post("/admin/categories", admincategories.Store).Name("admin.categories.store")
			route.Patch("/admin/categories/{category}", admincategories.Update).Name("admin.categories.update")
			route.Delete("/admin/categories/{category}", admincategories.Destroy).Name("admin.categories.destroy")
		})
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
