package factories

import (
	"strings"

	"go.laravel.com/factory"
	"go.laravel.com/str"

	"app/models"
)

var Gig = factory.New(func(fake *factory.Faker) models.Gig {
	title := fake.Sentence()
	loc := "Jakarta Selatan"
	sched := "Sabtu–Minggu, 09:00–17:00"

	return models.Gig{
		Title:        title,
		Slug:         str.Slug(str.ASCII(title)) + "-" + strings.ToLower(str.Random(6)),
		Description:  fake.Paragraph() + " " + fake.Paragraph(),
		WorkType:     models.WorkOnsite,
		Location:     &loc,
		ScheduleNote: &sched,
		PayType:      models.PayDaily,
		BudgetMin:    150000,
		Slots:        2,
		Status:       models.GigOpen,
		PublishedAt:  new(fake.Now()),
	}
}).For("employer", User).For("category", Category)

func DraftGig(_ *factory.Faker, gig *models.Gig) {
	gig.Status = models.GigDraft
	gig.PublishedAt = nil
}

func ClosedGig(_ *factory.Faker, gig *models.Gig) {
	gig.Status = models.GigClosed
}

