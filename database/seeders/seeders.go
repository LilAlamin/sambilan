package seeders

import (
	"context"
	"time"

	laravel "go.laravel.com"
	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database},
}

func database(ctx context.Context) error {
	categories, err := seedCategories(ctx)
	if err != nil {
		return err
	}

	hashed, err := hash.Make(ctx, "password")
	if err != nil {
		return err
	}

	now := date.Now(ctx)
	employerLoc := "Jakarta Selatan"
	employerPhone := "081234567890"
	employerBio := "Penyelenggara event komunitas & pemilik kedai kopi lokal di Jakarta Selatan."
	employer, _, err := model.FirstOrCreate[models.User](ctx,
		db.Values{"email": "employer@sambilan.id"},
		db.Values{
			"name":              "Raka Pratama",
			"email_verified_at": now,
			"password":          hashed,
			"active_mode":       models.ModeEmployer,
			"phone":             employerPhone,
			"location":          employerLoc,
			"bio":               employerBio,
		},
	)
	if err != nil {
		return err
	}

	seekerLoc := "Bandung"
	seekerPhone := "081298765432"
	seekerBio := "Mahasiswa tingkat akhir yang aktif mencari kerja sambilan weekend dan proyek desain/konten remote."
	seekerSkills := "Barista, Event Crew, Canva, Figma, Copywriting"
	seeker, _, err := model.FirstOrCreate[models.User](ctx,
		db.Values{"email": "seeker@sambilan.id"},
		db.Values{
			"name":              "Sinta Maharani",
			"email_verified_at": now,
			"password":          hashed,
			"active_mode":       models.ModeSeeker,
			"phone":             seekerPhone,
			"location":          seekerLoc,
			"bio":               seekerBio,
			"skills":            seekerSkills,
		},
	)
	if err != nil {
		return err
	}

	return seedSampleGigs(ctx, &employer, &seeker, categories, now)
}

func seedCategories(ctx context.Context) (map[string]models.Category, error) {
	items := []struct {
		name string
		slug string
		kind string
	}{
		{"Event & Kru Lapangan", "event-kru", "local"},
		{"F&B & Barista", "fnb-barista", "local"},
		{"Kurir & Logistik Harian", "kurir-logistik", "local"},
		{"Admin & Operasional", "admin-operasional", "both"},
		{"Desain Grafis & Konten", "desain-konten", "digital"},
		{"Web, IT & Data", "web-it-data", "digital"},
		{"Foto & Videografi", "foto-videografi", "both"},
		{"Tutor & Pengajar Privat", "tutor-privat", "both"},
	}

	result := make(map[string]models.Category, len(items))
	for _, item := range items {
		cat, _, err := model.FirstOrCreate[models.Category](ctx,
			db.Values{"slug": item.slug},
			db.Values{"name": item.name, "kind": item.kind},
		)
		if err != nil {
			return nil, err
		}
		result[item.slug] = cat
	}

	return result, nil
}

func seedSampleGigs(ctx context.Context, employer *models.User, seeker *models.User, categories map[string]models.Category, now time.Time) error {
	samples := []struct {
		slug         string
		categorySlug string
		title        string
		description  string
		workType     string
		location     *string
		scheduleNote *string
		payType      string
		budgetMin    int64
		budgetMax    *int64
		slots        int
		offsetHours  int
	}{
		{
			slug:         "barista-part-time-weekend-kemang",
			categorySlug: "fnb-barista",
			title:        "Barista Part-Time Weekend (Kemang)",
			description:  "Dibutuhkan barista santai untuk shift Sabtu & Minggu di kedai kopi area Kemang. Tugas utama meracik espresso-based drink, manual brew dasar, dan menjaga kebersihan bar. Tersedia makan siang & komisi minuman.",
			workType:     models.WorkOnsite,
			location:     new("Kemang, Jakarta Selatan"),
			scheduleNote: new("Sabtu & Minggu, 08:00–16:00 WIB"),
			payType:      models.PayDaily,
			budgetMin:    175000,
			budgetMax:    new(int64(225000)),
			slots:        2,
			offsetHours:  2,
		},
		{
			slug:         "kru-registrasi-booth-pameran-kreatif",
			categorySlug: "event-kru",
			title:        "Kru Registrasi & Booth Pameran Kreatif",
			description:  "Membantu registrasi pengunjung, scan tiket QR, dan mengarahkan peserta selama 2 hari pameran UMKM kreatif. Ramah, komunikatif, dan terbiasa kerja tim di lapangan.",
			workType:     models.WorkOnsite,
			location:     new("ICE BSD, Tangerang"),
			scheduleNote: new("Sabtu–Minggu, 10:00–19:00 WIB"),
			payType:      models.PayDaily,
			budgetMin:    200000,
			budgetMax:    new(int64(250000)),
			slots:        4,
			offsetHours:  5,
		},
		{
			slug:         "desain-12-konten-carousel-instagram",
			categorySlug: "desain-konten",
			title:        "Desain 12 Konten Carousel Instagram Brand Lokal",
			description:  "Membuat 12 desain carousel edukasi & promo produk minuman herbal untuk feed Instagram. Brief copywriting dan aset foto produk sudah disediakan, tinggal eksekusi layout rapi di Figma atau Canva.",
			workType:     models.WorkRemote,
			location:     nil,
			scheduleNote: new("Fleksibel, deadline 5 hari kerja"),
			payType:      models.PayFixed,
			budgetMin:    450000,
			budgetMax:    new(int64(600000)),
			slots:        1,
			offsetHours:  8,
		},
		{
			slug:         "input-rapikan-katalog-produk-marketplace",
			categorySlug: "web-it-data",
			title:        "Input & Rapikan 150 SKU Katalog Produk Marketplace",
			description:  "Memindahkan data produk dari spreadsheet ke dashboard toko online, merapikan variasi ukuran/warna, dan memastikan deskripsi sesuai template. Cocok dikerjakan malam hari dari rumah.",
			workType:     models.WorkRemote,
			location:     nil,
			scheduleNote: new("Fleksibel, target selesai 3 hari"),
			payType:      models.PayFixed,
			budgetMin:    300000,
			budgetMax:    new(int64(400000)),
			slots:        2,
			offsetHours:  12,
		},
		{
			slug:         "admin-live-balas-chat-toko-malam",
			categorySlug: "admin-operasional",
			title:        "Admin Balasan Chat & Order Shift Malam",
			description:  "Menangani pertanyaan pelanggan di WhatsApp dan marketplace setiap malam pukul 19:00–22:00 WIB. Briefing singkat 1 kali di kantor, selanjutnya bisa dikerjakan hybrid dari rumah.",
			workType:     models.WorkHybrid,
			location:     new("Tebet, Jakarta Selatan"),
			scheduleNote: new("Senin–Jumat, 19:00–22:00 WIB"),
			payType:      models.PayHourly,
			budgetMin:    30000,
			budgetMax:    new(int64(40000)),
			slots:        1,
			offsetHours:  18,
		},
		{
			slug:         "fotografer-dokumentasi-workshop-sabtu",
			categorySlug: "foto-videografi",
			title:        "Fotografer Dokumentasi Workshop Keramik",
			description:  "Mengabadikan momen peserta workshop keramik selama 4 jam termasuk edit warna dasar 40 foto terpilih dalam 2x24 jam setelah acara selesai.",
			workType:     models.WorkOnsite,
			location:     new("Dago, Bandung"),
			scheduleNote: new("Sabtu, 13:00–17:00 WIB"),
			payType:      models.PayFixed,
			budgetMin:    500000,
			budgetMax:    new(int64(650000)),
			slots:        1,
			offsetHours:  24,
		},
	}

	var firstGig models.Gig
	for i, s := range samples {
		cat := categories[s.categorySlug]
		published := now.Add(-time.Duration(s.offsetHours) * time.Hour)
		gig, _, err := model.FirstOrCreate[models.Gig](ctx,
			db.Values{"slug": s.slug},
			db.Values{
				"employer_id":   employer.ID,
				"category_id":   cat.ID,
				"title":         s.title,
				"description":   s.description,
				"work_type":     s.workType,
				"location":      s.location,
				"schedule_note": s.scheduleNote,
				"pay_type":      s.payType,
				"budget_min":    s.budgetMin,
				"budget_max":    s.budgetMax,
				"slots":         s.slots,
				"status":        models.GigOpen,
				"published_at":  published,
			},
		)
		if err != nil {
			return err
		}
		if i == 0 {
			firstGig = gig
		}
	}

	if firstGig.ID != 0 {
		_, _, err := model.FirstOrCreate[models.GigApplication](ctx,
			db.Values{"gig_id": firstGig.ID, "seeker_id": seeker.ID},
			db.Values{
				"cover_note":   "Halo! Saya sudah 1 tahun pengalaman jadi barista part-time di kedai kopi area Bandung dan akhir pekan ini sedang di Jakarta. Terbiasa dengan mesin espresso 2-group dan V60.",
				"proposed_pay": int64(200000),
				"status":       models.AppShortlisted,
			},
		)
		if err != nil {
			return err
		}
	}

	return nil
}
