import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import GigForm from '@/components/GigForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout';
import type { Category, Gig } from '@/types';

interface Props {
    gig: Gig;
    categories: Category[];
}

export default function Edit({ gig, categories }: Props) {
    return (
        <AppLayout title={`Edit: ${gig.title}`}>
            <div className="mx-auto max-w-3xl space-y-4">
                <Button asChild variant="ghost" size="sm" className="-ml-2">
                    <Link href={`/employer/gigs/${gig.id}`}>
                        <ArrowLeft className="size-4" />
                        <span>Kembali ke Detail Lowongan</span>
                    </Link>
                </Button>

                <Card className="rounded-3xl p-1 sm:p-3">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold tracking-[-0.03em]">Edit Lowongan</CardTitle>
                        <CardDescription>
                            Perbarui deskripsi, bayaran, atau ubah status publikasi lowonganmu.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <GigForm
                            action={`/employer/gigs/${gig.id}`}
                            method="patch"
                            categories={categories}
                            gig={gig}
                            submitLabel="Simpan Perubahan"
                            cancelHref={`/employer/gigs/${gig.id}`}
                        />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
