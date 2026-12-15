import { Card, CardContent } from '@/components/ui/card';
import PublicLayout from '@/layouts/PublicLayout';

const sections = [
    {
        title: '1. Data yang Kami Kumpulkan',
        body: 'Kami mengumpulkan informasi yang kamu berikan secara langsung saat mendaftar dan melengkapi profil, seperti nama, alamat email, nomor telepon/WhatsApp, domisili, bio singkat, daftar keahlian, isi lamaran, dan pesan chat terkait lowongan.',
    },
    {
        title: '2. Penggunaan Informasi',
        body: 'Data profil digunakan untuk menampilkan kredibilitasmu kepada Pemberi Sambilan saat melamar atau kepada Pelamar saat kamu membuka lowongan, mengelola status seleksi dan jadwal interview, serta menjaga keamanan akun.',
    },
    {
        title: '3. Visibilitas Data di Platform',
        body: 'Informasi profil dasar seperti nama, domisili, keahlian, dan bio dapat dilihat oleh pihak terkait dalam proses lowongan dan lamaran. Kata sandi selalu disimpan dalam bentuk terenkripsi (hash) dan tidak pernah dibagikan kepada siapa pun.',
    },
    {
        title: '4. Pesan Chat Real-Time',
        body: 'Percakapan di dalam ruang chat hanya dapat diakses oleh peserta yang terlibat langsung pada lamaran terkait (Pemberi Sambilan dan Pelamar yang bersangkutan).',
    },
    {
        title: '5. Hak Pengguna',
        body: 'Kamu dapat memperbarui data profil kapan saja melalui menu Profil & Keahlian, serta membatalkan lamaran yang masih berstatus pending. Untuk pertanyaan terkait privasi data, hubungi kami melalui halo@sambilan.id.',
    },
];

export default function Privacy() {
    return (
        <PublicLayout
            title="Kebijakan Privasi"
            badge="Diperbarui Desember 2026"
            heading="Kebijakan Privasi Sambilan"
            subheading="Komitmen kami dalam menjaga keamanan dan kejelasan penggunaan data pribadi setiap pengguna Sambilan."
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
