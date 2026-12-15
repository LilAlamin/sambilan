package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
	"go.laravel.com/model"
)

const (
	WorkOnsite = "onsite"
	WorkRemote = "remote"
	WorkHybrid = "hybrid"

	PayHourly = "hourly"
	PayDaily  = "daily"
	PayFixed  = "fixed"

	GigDraft     = "draft"
	GigOpen      = "open"
	GigClosed    = "closed"
	GigTakenDown = "taken_down"
)

type Gig struct {
	ID             int64      `json:"id"`
	EmployerID     int64      `json:"employer_id"`
	CategoryID     int64      `json:"category_id"`
	Title          string     `json:"title"`
	Slug           string     `json:"slug"`
	Description    string     `json:"description"`
	WorkType       string     `json:"work_type" db:",default"`
	Location       *string    `json:"location"`
	ScheduleNote   *string    `json:"schedule_note"`
	PayType        string     `json:"pay_type" db:",default"`
	BudgetMin      int64      `json:"budget_min"`
	BudgetMax      *int64     `json:"budget_max"`
	Slots          int        `json:"slots" db:",default"`
	Status         string     `json:"status" db:",default"`
	PublishedAt    *time.Time `json:"published_at"`
	ModeratedAt    *time.Time `json:"moderated_at"`
	ModerationNote *string    `json:"moderation_note"`
	CreatedAt      time.Time  `json:"created_at"`
	UpdatedAt      time.Time  `json:"updated_at"`

	Employer          *User            `json:"employer,omitzero" model:"belongs_to,foreign_key=employer_id"`
	Category          *Category        `json:"category,omitzero" model:"belongs_to"`
	Applications      []GigApplication `json:"applications,omitzero" model:"has_many"`
	ApplicationsCount *int             `json:"applications_count,omitzero" model:"count"`
}

func OpenGigs(q *model.Builder[Gig]) *model.Builder[Gig] {
	activeEmployerIDs := model.Query[User]().WhereNull("suspended_at").Select("id")
	return q.WhereEq("status", GigOpen).WhereIn("employer_id", activeEmployerIDs)
}

func ManageGig(gig *Gig) auth.Ability[User] {
	return func(_ context.Context, user *User) error {
		if user.ID != gig.EmployerID {
			return auth.DenyAsNotFound()
		}

		return nil
	}
}
