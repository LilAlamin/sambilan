package admincategories

import (
	"context"
	"fmt"
	"strings"
	"unicode"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type SaveCategory struct {
	Name string `json:"name"`
	Kind string `json:"kind"`
}

func (f *SaveCategory) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Min(2), rule.Max(100)),
		rule.Field(&f.Kind, rule.Required, rule.In("local", "digital", "both")),
	)
}

func Index(r *web.Request) *web.Response {
	categories, err := model.Query[models.Category]().
		WithCount("gigs").
		OrderBy("name").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Categories/Index", inertia.Props{
		"categories": categories,
	})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[SaveCategory]()
	if err != nil {
		return web.Fail(err)
	}

	name := strings.TrimSpace(form.Name)
	slug, err := uniqueCategorySlug(r, name, 0)
	if err != nil {
		return web.Fail(err)
	}

	cat := &models.Category{
		Name: name,
		Slug: slug,
		Kind: form.Kind,
	}
	if err := model.Create(r, cat); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Kategori \""+name+"\" berhasil ditambahkan.")

	return web.Back()
}

func Update(r *web.Request) *web.Response {
	cat, err := model.FromRoute[models.Category](r, "category")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[SaveCategory]()
	if err != nil {
		return web.Fail(err)
	}

	name := strings.TrimSpace(form.Name)
	slug := cat.Slug
	if name != cat.Name {
		slug, err = uniqueCategorySlug(r, name, cat.ID)
		if err != nil {
			return web.Fail(err)
		}
	}

	if err := model.Update(r, &cat, db.Values{
		"name": name,
		"slug": slug,
		"kind": form.Kind,
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Kategori berhasil diperbarui.")

	return web.Back()
}

func Destroy(r *web.Request) *web.Response {
	cat, err := model.FromRoute[models.Category](r, "category")
	if err != nil {
		return web.Fail(err)
	}

	gigsCount, err := model.Query[models.Gig]().
		WhereEq("category_id", cat.ID).
		Count(r)
	if err != nil {
		return web.Fail(err)
	}

	if gigsCount > 0 {
		return web.Invalid("category", fmt.Sprintf("Kategori \"%s\" masih dipakai oleh %d lowongan sehingga tidak dapat dihapus.", cat.Name, gigsCount))
	}

	if err := model.Delete(r, &cat); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Kategori \""+cat.Name+"\" berhasil dihapus.")

	return web.Back()
}

func uniqueCategorySlug(ctx context.Context, name string, ignoreID int64) (string, error) {
	base := slugify(name)
	if base == "" {
		base = "kategori"
	}

	candidate := base
	for i := 2; i < 100; i++ {
		q := model.Query[models.Category]().WhereEq("slug", candidate)
		if ignoreID > 0 {
			q = q.WhereNe("id", ignoreID)
		}
		count, err := q.Count(ctx)
		if err != nil {
			return "", err
		}
		if count == 0 {
			return candidate, nil
		}
		candidate = fmt.Sprintf("%s-%d", base, i)
	}

	return candidate, nil
}

func slugify(s string) string {
	var b strings.Builder
	lastDash := false
	for _, r := range strings.ToLower(strings.TrimSpace(s)) {
		if unicode.IsLetter(r) || unicode.IsDigit(r) {
			b.WriteRune(r)
			lastDash = false
		} else if !lastDash && b.Len() > 0 {
			b.WriteByte('-')
			lastDash = true
		}
	}
	return strings.TrimRight(b.String(), "-")
}
