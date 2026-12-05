package actions

import (
	"context"
	"strings"

	"go.laravel.com/date"
	"go.laravel.com/model"
	"go.laravel.com/str"

	"app/models"
)

type GigData struct {
	CategoryID   int64
	Title        string
	Description  string
	WorkType     string
	Location     *string
	ScheduleNote *string
	PayType      string
	BudgetMin    int64
	BudgetMax    *int64
	Slots        int
	Status       string
}

func CreateGig(ctx context.Context, employer *models.User, data GigData) (models.Gig, error) {
	base := str.Slug(str.ASCII(data.Title))
	if base == "" {
		base = "gig"
	}

	gig := models.Gig{
		EmployerID:   employer.ID,
		CategoryID:   data.CategoryID,
		Title:        data.Title,
		Slug:         base + "-" + strings.ToLower(str.Random(6)),
		Description:  data.Description,
		WorkType:     data.WorkType,
		Location:     data.Location,
		ScheduleNote: data.ScheduleNote,
		PayType:      data.PayType,
		BudgetMin:    data.BudgetMin,
		BudgetMax:    data.BudgetMax,
		Slots:        data.Slots,
		Status:       data.Status,
	}

	if data.Status == models.GigOpen {
		gig.PublishedAt = new(date.Now(ctx))
	}

	if err := model.Create(ctx, &gig); err != nil {
		return models.Gig{}, err
	}

	return gig, nil
}

func UpdateGig(ctx context.Context, gig *models.Gig, data GigData) error {
	gig.CategoryID = data.CategoryID
	gig.Title = data.Title
	gig.Description = data.Description
	gig.WorkType = data.WorkType
	gig.Location = data.Location
	gig.ScheduleNote = data.ScheduleNote
	gig.PayType = data.PayType
	gig.BudgetMin = data.BudgetMin
	gig.BudgetMax = data.BudgetMax
	gig.Slots = data.Slots
	gig.Status = data.Status

	if data.Status == models.GigOpen && gig.PublishedAt == nil {
		gig.PublishedAt = new(date.Now(ctx))
	}

	return model.Save(ctx, gig)
}

