package models

import "time"

type EmployerProfile struct {
	ID           int64     `json:"id"`
	UserID       int64     `json:"user_id"`
	BusinessName string    `json:"business_name"`
	BusinessType *string   `json:"business_type"`
	Phone        *string   `json:"phone"`
	Location     *string   `json:"location"`
	Website      *string   `json:"website"`
	Description  *string   `json:"description"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`

	User *User `json:"user,omitzero" model:"belongs_to"`
}
