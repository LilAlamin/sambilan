import GigForm from '@/components/GigForm';
import AppLayout from '@/layouts/AppLayout';
import type { Category } from '@/types';

interface Props {
    categories: Category[];
}

export default function Create({ categories }: Props) {
    return (
        <AppLayout title="Pasang Lowongan Baru">
            <div className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
                <h1 className="text-2xl font-semibold text-stone-900">Pasang Side Gig Baru</h1>
                <p className="mt-1 text-sm text-stone-600">
                    Isi detail pekerjaan sambilan, lokasi atau sifat remote, dan kisaran bayarannya.
                </p>

                <div className="mt-6">
                    <GigForm
                        action="/employer/gigs"
                        method="post"
                        categories={categories}
                        submitLabel="Simpan Lowongan"
                        cancelHref="/employer/gigs"
                    />
                </div>
            </div>
        </AppLayout>
    );
}
