package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
)

const (
	ModeSeeker   = "seeker"
	ModeEmployer = "employer"

	RoleUser       = "user"
	RoleSuperAdmin = "super_admin"
)

type User struct {
	ID              int64      `json:"id"`
	Name            string     `json:"name"`
	Email           string     `json:"email"`
	EmailVerifiedAt *time.Time `json:"email_verified_at"`
	Password        string     `json:"-"`
	RememberToken   *string    `json:"-"`
	Role            string     `json:"role" db:",default"`
	ActiveMode      string     `json:"active_mode" db:",default"`
	SuspendedAt     *time.Time `json:"suspended_at"`
	SuspendedReason *string    `json:"suspended_reason"`
	Phone           *string    `json:"phone"`
	Location        *string    `json:"location"`
	Bio             *string    `json:"bio"`
	Skills          *string    `json:"skills"`
	CreatedAt       time.Time  `json:"created_at"`
	UpdatedAt       time.Time  `json:"updated_at"`

	EmployerProfile   *EmployerProfile `json:"employer_profile,omitzero" model:"has_one"`
	PostedGigs        []Gig            `json:"posted_gigs,omitzero" model:"has_many,foreign_key=employer_id"`
	Applications      []GigApplication `json:"applications,omitzero" model:"has_many,foreign_key=seeker_id"`
	PostedGigsCount   *int             `json:"posted_gigs_count,omitzero" model:"count"`
	ApplicationsCount *int             `json:"applications_count,omitzero" model:"count"`
}

func (u *User) IsSuperAdmin() bool {
	return u != nil && u.Role == RoleSuperAdmin
}

func (u *User) IsSuspended() bool {
	return u != nil && u.SuspendedAt != nil
}

func (u *User) HomePath() string {
	if u.IsSuperAdmin() {
		return "/admin/dashboard"
	}
	if u.ActiveMode == ModeEmployer {
		return "/employer/dashboard"
	}

	return "/dashboard"
}

func CurrentUser(ctx context.Context) *User {
	return auth.User[User](ctx)
}
