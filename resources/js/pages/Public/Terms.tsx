import { Card, CardContent } from '@/components/ui/card';
import PublicLayout from '@/layouts/PublicLayout';

const sections = [
    {
        title: '1. Ruang Lingkup Layanan',
        body: 'Sambilan adalah platform penghubung antara Pencari Sambilan dan Pemberi Sambilan untuk pekerjaan lokal (onsite/hybrid) maupun proyek jarak jauh (remote). Sambilan menyediakan sarana publikasi lowongan, pelacakan status lamaran, dan komunikasi chat real-time.',
    },
    {
        title: '2. Akun & Keamanan',
        body: 'Setiap pengguna bertanggung jawab atas keakuratan informasi profil, kerahasiaan kata sandi, serta seluruh aktivitas yang dilakukan melalui akunnya. Satu akun dapat digunakan untuk Mode Pencari Sambilan maupun Mode Pemberi Sambilan.',
    },
    {
        title: '3. Ketentuan Pemasangan Lowongan',
        body: 'Pemberi Sambilan wajib mencantumkan informasi pekerjaan yang jujur, jelas, legal, dan tidak menyesatkan, termasuk skema bayaran, lokasi kerja, serta jadwal yang realistis. Lowongan yang melanggar hukum atau mengandung unsur penipuan dapat dihapus sewaktu-waktu.',
    },
    {
        title: '4. Ketentuan Lamaran & Kesepakatan Kerja',
        body: 'Pencari Sambilan wajib memberikan data pengalaman dan keahlian yang benar saat melamar. Kesepakatan detail pekerjaan, jadwal pelaksanaan, dan pembayaran upah dilakukan secara langsung dan transparan antara Pemberi Sambilan dan Pencari Sambilan.',
    },
    {
        title: '5. Etika Komunikasi',
        body: 'Fitur chat real-time disediakan untuk mempermudah koordinasi interview dan pekerjaan. Pengguna dilarang mengirimkan spam, konten tidak pantas, atau permintaan data sensitif yang tidak relevan dengan pekerjaan.',
    },
    {
        title: '6. Perubahan Ketentuan',
        body: 'Sambilan dapat memperbarui Syarat & Ketentuan ini dari waktu ke waktu demi peningkatan keamanan dan kenyamanan layanan. Perubahan akan diberitahukan melalui halaman ini.',
    },
];

export default function Terms() {
    return (
        <PublicLayout
            title="Syarat & Ketentuan"
            badge="Diperbarui Desember 2026"
            heading="Syarat & Ketentuan Penggunaan"
            subheading="Aturan dasar penggunaan platform Sambilan demi menjaga pengalaman yang aman, jelas, dan saling menghargai bagi Pencari Sambilan maupun Pemberi Sambilan."
        >
            <Card className="mx-auto max-w-3xl rounded-3xl p-2 sm:p-4">
                <CardContent className="space-y-7 py-4">
                    {sections.map((section) => (
                        <section key={section.title} className="space-y-2">
                            <h2 className="text-base font-bold text-slate-950 sm:text-lg">{section.title}</h2>
                            <p className="text-sm leading-relaxed text-slate-600">{section.body}</p>
                        </section>
                    ))}
                </CardContent>
            </Card>
        </PublicLayout>
    );
}
