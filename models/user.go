package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
)

const (
	ModeSeeker   = "seeker"
	ModeEmployer = "employer"
)

type User struct {
	ID              int64      `json:"id"`
	Name            string     `json:"name"`
	Email           string     `json:"email"`
	EmailVerifiedAt *time.Time `json:"email_verified_at"`
	Password        string     `json:"-"`
	RememberToken   *string    `json:"-"`
	ActiveMode      string     `json:"active_mode" db:",default"`
	Phone           *string    `json:"phone"`
	Location        *string    `json:"location"`
	Bio             *string    `json:"bio"`
	Skills          *string    `json:"skills"`
	CreatedAt       time.Time  `json:"created_at"`
	UpdatedAt       time.Time  `json:"updated_at"`

	PostedGigs   []Gig            `json:"posted_gigs,omitzero" model:"has_many,foreign_key=employer_id"`
	Applications []GigApplication `json:"applications,omitzero" model:"has_many,foreign_key=seeker_id"`
}

func (u *User) HomePath() string {
	if u.ActiveMode == ModeEmployer {
		return "/employer/dashboard"
	}

	return "/dashboard"
}

func CurrentUser(ctx context.Context) *User {
	return auth.User[User](ctx)
}
