import GigForm from '@/components/GigForm';
import AppLayout from '@/layouts/AppLayout';
import type { Category, Gig } from '@/types';

interface Props {
    gig: Gig;
    categories: Category[];
}

export default function Edit({ gig, categories }: Props) {
    return (
        <AppLayout title={`Edit: ${gig.title}`}>
            <div className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
                <h1 className="text-2xl font-semibold text-stone-900">Edit Lowongan</h1>
                <p className="mt-1 text-sm text-stone-600">
                    Perbarui deskripsi, bayaran, atau ubah status publikasi lowonganmu.
                </p>

                <div className="mt-6">
                    <GigForm
                        action={`/employer/gigs/${gig.id}`}
                        method="patch"
                        categories={categories}
                        gig={gig}
                        submitLabel="Simpan Perubahan"
                        cancelHref={`/employer/gigs/${gig.id}`}
                    />
                </div>
            </div>
        </AppLayout>
    );
}
