package models

import "time"

type Category struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Slug      string    `json:"slug"`
	Kind      string    `json:"kind" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	Gigs      []Gig `json:"gigs,omitzero" model:"has_many"`
	GigsCount *int  `json:"gigs_count,omitzero" model:"count"`
}
