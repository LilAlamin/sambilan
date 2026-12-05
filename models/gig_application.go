package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
)

const (
	AppPending     = "pending"
	AppShortlisted = "shortlisted"
	AppInterview   = "interview"
	AppAccepted    = "accepted"
	AppRejected    = "rejected"
)

type GigApplication struct {
	ID                int64      `json:"id"`
	GigID             int64      `json:"gig_id"`
	SeekerID          int64      `json:"seeker_id"`
	CoverNote         string     `json:"cover_note"`
	ProposedPay       *int64     `json:"proposed_pay"`
	Status            string     `json:"status" db:",default"`
	InterviewSchedule *string    `json:"interview_schedule"`
	InterviewLocation *string    `json:"interview_location"`
	EmployerNote      *string    `json:"employer_note"`
	StatusUpdatedAt   *time.Time `json:"status_updated_at"`
	CreatedAt         time.Time  `json:"created_at"`
	UpdatedAt         time.Time  `json:"updated_at"`

	Gig    *Gig  `json:"gig,omitzero" model:"belongs_to"`
	Seeker *User `json:"seeker,omitzero" model:"belongs_to,foreign_key=seeker_id"`
}

func WithdrawApplication(app *GigApplication) auth.Ability[User] {
	return func(_ context.Context, user *User) error {
		if user.ID != app.SeekerID {
			return auth.DenyAsNotFound()
		}

		return nil
	}
}

func ReviewApplication(gig *Gig) auth.Ability[User] {
	return func(_ context.Context, user *User) error {
		if user.ID != gig.EmployerID {
			return auth.DenyAsNotFound()
		}

		return nil
	}
}
