package admingigs

import (
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type GigFilters struct {
	Q        string `json:"q"`
	Status   string `json:"status"`
	Category string `json:"category"`
	WorkType string `json:"work_type"`
}

func (f *GigFilters) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.In(models.GigOpen, models.GigDraft, models.GigClosed, models.GigTakenDown)),
		rule.Field(&f.WorkType, rule.In(models.WorkOnsite, models.WorkRemote, models.WorkHybrid)),
	)
}

type ModerateGig struct {
	Status         string  `json:"status"`
	ModerationNote *string `json:"moderation_note"`
}

func (f *ModerateGig) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.Required, rule.In(models.GigTakenDown, models.GigOpen, models.GigClosed)),
		rule.Field(&f.ModerationNote, rule.Max(255)),
	)
}

func Index(r *web.Request) *web.Response {
	var filters GigFilters
	if err := r.QueryInto(&filters); err != nil {
		return web.Fail(err)
	}

	gigs, err := model.Query[models.Gig]().
		With("category", "employer.employer_profile").
		WithCount("applications").
		When(filters.Q != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			pattern := "%" + filters.Q + "%"
			return q.WhereGroup(func(sub *model.Builder[models.Gig]) *model.Builder[models.Gig] {
				return sub.
					WhereLike("title", pattern, false).
					OrWhereLike("description", pattern, false).
					OrWhereLike("location", pattern, false)
			})
		}).
		When(filters.Status != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			return q.WhereEq("status", filters.Status)
		}).
		When(filters.Category != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			catIDs := model.Query[models.Category]().WhereEq("slug", filters.Category).Select("id")
			return q.WhereIn("category_id", catIDs)
		}).
		When(filters.WorkType != "", func(q *model.Builder[models.Gig]) *model.Builder[models.Gig] {
			return q.WhereEq("work_type", filters.WorkType)
		}).
		Latest("created_at").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	categories, err := model.Query[models.Category]().OrderBy("name").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Gigs/Index", inertia.Props{
		"gigs":       gigs,
		"categories": categories,
		"filters":    filters,
	})
}

func Update(r *web.Request) *web.Response {
	gig, err := model.FromRoute[models.Gig](r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[ModerateGig]()
	if err != nil {
		return web.Fail(err)
	}

	values := db.Values{
		"status": form.Status,
	}

	if form.Status == models.GigTakenDown {
		now := date.Now(r)
		var note *string
		if form.ModerationNote != nil {
			trimmed := strings.TrimSpace(*form.ModerationNote)
			if trimmed != "" {
				note = &trimmed
			}
		}
		values["moderated_at"] = now
		values["moderation_note"] = note
	} else {
		values["moderated_at"] = nil
		values["moderation_note"] = nil
	}

	if err := model.Update(r, &gig, values); err != nil {
		return web.Fail(err)
	}

	if form.Status == models.GigTakenDown {
		inertia.Flash(r, "toast", "Lowongan berhasil diturunkan (takedown).")
	} else {
		inertia.Flash(r, "toast", "Status lowongan berhasil diperbarui.")
	}

	return web.Back()
}

func Destroy(r *web.Request) *web.Response {
	gig, err := model.FromRoute[models.Gig](r, "gig")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &gig); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Lowongan berhasil dihapus permanen.")

	return web.Back()
}
