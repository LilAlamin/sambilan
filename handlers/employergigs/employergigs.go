package employergigs

import (
	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/actions"
	"app/models"
)

type GigFilters struct {
	Status string `json:"status"`
}

func (f *GigFilters) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.In(models.GigDraft, models.GigOpen, models.GigClosed)),
	)
}

type SaveGig struct {
	CategoryID   int64   `json:"category_id"`
	Title        string  `json:"title"`
	Description  string  `json:"description"`
	WorkType     string  `json:"work_type"`
	Location     *string `json:"location"`
	ScheduleNote *string `json:"schedule_note"`
	PayType      string  `json:"pay_type"`
	BudgetMin    int64   `json:"budget_min"`
	BudgetMax    *int64  `json:"budget_max"`
	Slots        int     `json:"slots"`
	Status       string  `json:"status"`
}

func (f *SaveGig) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.CategoryID, rule.Required, model.Exists[models.Category]()),
		rule.Field(&f.Title, rule.Required, rule.Max(160)),
		rule.Field(&f.Description, rule.Required, rule.Min(20), rule.Max(5000)),
		rule.Field(&f.WorkType, rule.Required, rule.In(models.WorkOnsite, models.WorkRemote, models.WorkHybrid)),
		rule.Field(&f.Location, rule.Max(150)),
		rule.Field(&f.ScheduleNote, rule.Max(150)),
		rule.Field(&f.PayType, rule.Required, rule.In(models.PayHourly, models.PayDaily, models.PayFixed)),
		rule.Field(&f.BudgetMin, rule.Required, rule.Min(10000)),
		rule.Field(&f.BudgetMax, rule.Min(10000)),
		rule.Field(&f.Slots, rule.Required, rule.Min(1), rule.Max(100)),
		rule.Field(&f.Status, rule.Required, rule.In(models.GigDraft, models.GigOpen, models.GigClosed)),
	)
}

func (f *SaveGig) validateBusinessRules() *web.Response {
	if f.WorkType != models.WorkRemote && (f.Location == nil || *f.Location == "") {
		return web.Invalid("location", "Lokasi wajib diisi untuk pekerjaan onsite atau hybrid.")
	}

	if f.BudgetMax != nil && *f.BudgetMax < f.BudgetMin {
		return web.Invalid("budget_max", "Batas atas bayaran tidak boleh lebih kecil dari batas bawah.")
	}

	return nil
}

func (f *SaveGig) toData() actions.GigData {
	return actions.GigData{
		CategoryID:   f.CategoryID,
		Title:        f.Title,
		Description:  f.Description,
		WorkType:     f.WorkType,
		Location:     f.Location,
		ScheduleNote: f.ScheduleNote,
		PayType:      f.PayType,
		BudgetMin:    f.BudgetMin,
		BudgetMax:    f.BudgetMax,
		Slots:        f.Slots,
		Status:       f.Status,
	}
}

func Index(r *web.Request) *web.Response {
	var filters GigFilters
	if err := r.QueryInto(&filters); err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)

	gigs, err := model.Query[models.Gig]().
		WhereEq("employer_id", user.ID).
		When(filters.Status != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			return q.WhereEq("status", filters.Status)
		}).
		With("category").
		WithCount("applications").
		Latest("created_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Employer/Gigs/Index", inertia.Props{
		"gigs":    gigs,
		"filters": filters,
	})
}

func Create(r *web.Request) *web.Response {
	categories, err := model.Query[models.Category]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Employer/Gigs/Create", inertia.Props{
		"categories": categories,
	})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[SaveGig]()
	if err != nil {
		return web.Fail(err)
	}

	if invalid := form.validateBusinessRules(); invalid != nil {
		return invalid
	}

	gig, err := actions.CreateGig(r, models.CurrentUser(r), form.toData())
	if err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Lowongan berhasil disimpan!")

	return web.RedirectRoute("employer.gigs.show", "gig", gig.ID)
}

func Show(r *web.Request) *web.Response {
	gig, err := model.Query[models.Gig]().
		With("category").
		WithQuery("applications", func(q *model.Builder[models.GigApplication]) *model.Builder[models.GigApplication] {
			return q.With("seeker").Latest("created_at").OrderByDesc("id")
		}).
		FromRoute(r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.ManageGig(&gig)); err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Employer/Gigs/Show", inertia.Props{
		"gig": gig,
	})
}

func Edit(r *web.Request) *web.Response {
	gig, err := model.FromRoute[models.Gig](r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.ManageGig(&gig)); err != nil {
		return web.Fail(err)
	}

	categories, err := model.Query[models.Category]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Employer/Gigs/Edit", inertia.Props{
		"gig":        gig,
		"categories": categories,
	})
}

func Update(r *web.Request) *web.Response {
	gig, err := model.FromRoute[models.Gig](r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.ManageGig(&gig)); err != nil {
		return web.Fail(err)
	}

	if gig.Status == models.GigTakenDown {
		return web.Invalid("status", "Lowongan ini diturunkan oleh admin dan tidak dapat diubah kembali menjadi aktif.")
	}

	form, err := r.Validate[SaveGig]()
	if err != nil {
		return web.Fail(err)
	}

	if invalid := form.validateBusinessRules(); invalid != nil {
		return invalid
	}

	if err := actions.UpdateGig(r, &gig, form.toData()); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Lowongan diperbarui.")

	return web.RedirectRoute("employer.gigs.show", "gig", gig.ID)
}

func Destroy(r *web.Request) *web.Response {
	gig, err := model.FromRoute[models.Gig](r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.ManageGig(&gig)); err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &gig); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Lowongan dihapus.")

	return web.RedirectRoute("employer.gigs.index")
}
