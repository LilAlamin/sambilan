package actions

import (
	"context"
	"errors"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

var (
	ErrGigNotOpen           = errors.New("lowongan ini sudah tidak menerima lamaran")
	ErrOwnGig               = errors.New("kamu tidak bisa melamar ke lowongan yang kamu pasang sendiri")
	ErrDuplicateApplication = errors.New("kamu sudah mengirim lamaran untuk lowongan ini")
)

type ApplicationProgressUpdate struct {
	Status            string
	InterviewSchedule *string
	InterviewLocation *string
	EmployerNote      *string
}

func ApplyToGig(ctx context.Context, seeker *models.User, gig *models.Gig, coverNote string, proposedPay *int64) (models.GigApplication, error) {
	if gig.Status != models.GigOpen {
		return models.GigApplication{}, ErrGigNotOpen
	}

	if gig.EmployerID == seeker.ID {
		return models.GigApplication{}, ErrOwnGig
	}

	exists, err := model.Query[models.GigApplication]().
		WhereEq("gig_id", gig.ID).
		WhereEq("seeker_id", seeker.ID).
		Exists(ctx)
	if err != nil {
		return models.GigApplication{}, err
	}
	if exists {
		return models.GigApplication{}, ErrDuplicateApplication
	}

	now := date.Now(ctx)
	application := models.GigApplication{
		GigID:           gig.ID,
		SeekerID:        seeker.ID,
		CoverNote:       coverNote,
		ProposedPay:     proposedPay,
		Status:          models.AppPending,
		StatusUpdatedAt: &now,
	}

	if err := model.Create(ctx, &application); err != nil {
		if db.IsUniqueViolation(err) {
			return models.GigApplication{}, ErrDuplicateApplication
		}

		return models.GigApplication{}, err
	}

	return application, nil
}

func UpdateApplicationStatus(ctx context.Context, app *models.GigApplication, in ApplicationProgressUpdate) error {
	values := db.Values{
		"status":            in.Status,
		"status_updated_at": date.Now(ctx),
	}

	if in.InterviewSchedule != nil {
		values["interview_schedule"] = in.InterviewSchedule
	}
	if in.InterviewLocation != nil {
		values["interview_location"] = in.InterviewLocation
	}
	if in.EmployerNote != nil {
		values["employer_note"] = in.EmployerNote
	}

	return model.Update(ctx, app, values)
}
