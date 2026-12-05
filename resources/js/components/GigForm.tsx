import { Form, Link } from '@inertiajs/react';

import type { Category, Gig } from '../types';

interface GigFormProps {
    action: string;
    method: 'post' | 'patch';
    categories: Category[];
    gig?: Gig;
    submitLabel: string;
    cancelHref: string;
}

export default function GigForm({ action, method, categories, gig, submitLabel, cancelHref }: GigFormProps) {
    const defaultCategoryId = gig?.category_id ?? categories[0]?.id ?? '';
    const defaultWorkType = gig?.work_type ?? 'onsite';
    const defaultPayType = gig?.pay_type ?? 'daily';
    const defaultStatus = gig?.status ?? 'open';

    return (
        <Form action={action} method={method} className="space-y-6">
            {({ errors, processing }) => (
                <>
                    <div className="space-y-1.5">
                        <label htmlFor="title" className="block text-sm font-medium text-stone-800">
                            Judul Lowongan <span aria-hidden="true">*</span>
                        </label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            required
                            maxLength={160}
                            defaultValue={gig?.title ?? ''}
                            placeholder="Contoh: Barista Part-Time Weekend atau Desain Banner Promo"
                            aria-invalid={Boolean(errors.title)}
                            aria-describedby={errors.title ? 'title-error' : undefined}
                            className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                        />
                        {errors.title && (
                            <p id="title-error" className="text-sm text-rose-600">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-1.5">
                            <label htmlFor="category_id" className="block text-sm font-medium text-stone-800">
                                Kategori <span aria-hidden="true">*</span>
                            </label>
                            <select
                                id="category_id"
                                name="category_id"
                                required
                                defaultValue={String(defaultCategoryId)}
                                aria-invalid={Boolean(errors.category_id)}
                                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                            >
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category_id && <p className="text-sm text-rose-600">{errors.category_id}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="slots" className="block text-sm font-medium text-stone-800">
                                Jumlah Orang Dibutuhkan <span aria-hidden="true">*</span>
                            </label>
                            <input
                                id="slots"
                                name="slots"
                                type="number"
                                min={1}
                                max={100}
                                required
                                defaultValue={gig?.slots ?? 1}
                                aria-invalid={Boolean(errors.slots)}
                                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                            />
                            {errors.slots && <p className="text-sm text-rose-600">{errors.slots}</p>}
                        </div>
                    </div>

                    <fieldset className="space-y-2">
                        <legend className="text-sm font-medium text-stone-800">
                            Tipe Kerja <span aria-hidden="true">*</span>
                        </legend>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                { value: 'onsite', label: 'Di Lokasi (Onsite)', desc: 'Kerja fisik di tempat' },
                                { value: 'remote', label: 'Remote / Online', desc: 'Dikerjakan dari mana saja' },
                                { value: 'hybrid', label: 'Hybrid', desc: 'Gabungan lokasi & online' },
                            ].map((opt) => (
                                <label
                                    key={opt.value}
                                    className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-stone-200 bg-stone-50/70 p-3 hover:border-indigo-300"
                                >
                                    <input
                                        type="radio"
                                        name="work_type"
                                        value={opt.value}
                                        defaultChecked={defaultWorkType === opt.value}
                                        className="mt-1 accent-indigo-600"
                                    />
                                    <span>
                                        <span className="block text-sm font-medium text-stone-900">{opt.label}</span>
                                        <span className="block text-xs text-stone-500">{opt.desc}</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                        {errors.work_type && <p className="text-sm text-rose-600">{errors.work_type}</p>}
                    </fieldset>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-1.5">
                            <label htmlFor="location" className="block text-sm font-medium text-stone-800">
                                Lokasi (wajib untuk Onsite / Hybrid)
                            </label>
                            <input
                                id="location"
                                name="location"
                                type="text"
                                maxLength={150}
                                defaultValue={gig?.location ?? ''}
                                placeholder="Contoh: Kemang, Jakarta Selatan"
                                aria-invalid={Boolean(errors.location)}
                                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                            />
                            {errors.location && <p className="text-sm text-rose-600">{errors.location}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="schedule_note" className="block text-sm font-medium text-stone-800">
                                Jadwal / Tenggat Waktu
                            </label>
                            <input
                                id="schedule_note"
                                name="schedule_note"
                                type="text"
                                maxLength={150}
                                defaultValue={gig?.schedule_note ?? ''}
                                placeholder="Contoh: Sabtu–Minggu 09:00–17:00 atau 5 hari kerja"
                                aria-invalid={Boolean(errors.schedule_note)}
                                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                            />
                            {errors.schedule_note && <p className="text-sm text-rose-600">{errors.schedule_note}</p>}
                        </div>
                    </div>

                    <fieldset className="space-y-2">
                        <legend className="text-sm font-medium text-stone-800">
                            Skema Bayaran <span aria-hidden="true">*</span>
                        </legend>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                { value: 'hourly', label: 'Per Jam' },
                                { value: 'daily', label: 'Per Hari / Shift' },
                                { value: 'fixed', label: 'Borongan / Per Proyek' },
                            ].map((opt) => (
                                <label
                                    key={opt.value}
                                    className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-stone-200 bg-stone-50/70 p-3 hover:border-indigo-300"
                                >
                                    <input
                                        type="radio"
                                        name="pay_type"
                                        value={opt.value}
                                        defaultChecked={defaultPayType === opt.value}
                                        className="accent-indigo-600"
                                    />
                                    <span className="text-sm font-medium text-stone-900">{opt.label}</span>
                                </label>
                            ))}
                        </div>
                        {errors.pay_type && <p className="text-sm text-rose-600">{errors.pay_type}</p>}
                    </fieldset>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-1.5">
                            <label htmlFor="budget_min" className="block text-sm font-medium text-stone-800">
                                Bayaran Minimum (IDR) <span aria-hidden="true">*</span>
                            </label>
                            <input
                                id="budget_min"
                                name="budget_min"
                                type="number"
                                min={10000}
                                step={5000}
                                required
                                defaultValue={gig?.budget_min ?? 150000}
                                aria-invalid={Boolean(errors.budget_min)}
                                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                            />
                            {errors.budget_min && <p className="text-sm text-rose-600">{errors.budget_min}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="budget_max" className="block text-sm font-medium text-stone-800">
                                Bayaran Maksimum (IDR, opsional)
                            </label>
                            <input
                                id="budget_max"
                                name="budget_max"
                                type="number"
                                min={10000}
                                step={5000}
                                defaultValue={gig?.budget_max ?? ''}
                                aria-invalid={Boolean(errors.budget_max)}
                                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                            />
                            {errors.budget_max && <p className="text-sm text-rose-600">{errors.budget_max}</p>}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="description" className="block text-sm font-medium text-stone-800">
                            Deskripsi Pekerjaan &amp; Kualifikasi <span aria-hidden="true">*</span>
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            rows={5}
                            required
                            minLength={20}
                            maxLength={5000}
                            defaultValue={gig?.description ?? ''}
                            placeholder="Jelaskan detail pekerjaan, jam kerja atau deliverable, serta perlengkapan yang perlu disiapkan..."
                            aria-invalid={Boolean(errors.description)}
                            className="w-full rounded-xl border border-stone-300 bg-white p-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
                        />
                        {errors.description && <p className="text-sm text-rose-600">{errors.description}</p>}
                    </div>

                    <fieldset className="space-y-2">
                        <legend className="text-sm font-medium text-stone-800">
                            Status Publikasi <span aria-hidden="true">*</span>
                        </legend>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                { value: 'open', label: 'Tayangkan (Open)' },
                                { value: 'draft', label: 'Simpan Draft' },
                                { value: 'closed', label: 'Tutup Lowongan' },
                            ].map((opt) => (
                                <label
                                    key={opt.value}
                                    className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-stone-200 bg-stone-50/70 p-3 hover:border-indigo-300"
                                >
                                    <input
                                        type="radio"
                                        name="status"
                                        value={opt.value}
                                        defaultChecked={defaultStatus === opt.value}
                                        className="accent-indigo-600"
                                    />
                                    <span className="text-sm font-medium text-stone-900">{opt.label}</span>
                                </label>
                            ))}
                        </div>
                        {errors.status && <p className="text-sm text-rose-600">{errors.status}</p>}
                    </fieldset>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="min-h-12 cursor-pointer rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                            {processing ? 'Menyimpan...' : submitLabel}
                        </button>
                        <Link
                            href={cancelHref}
                            className="inline-flex min-h-12 items-center rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
                        >
                            Batal
                        </Link>
                    </div>
                </>
            )}
        </Form>
    );
}
