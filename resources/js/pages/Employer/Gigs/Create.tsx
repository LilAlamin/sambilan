import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import GigForm from '@/components/GigForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout';
import type { Category } from '@/types';

interface Props {
    categories: Category[];
}

export default function Create({ categories }: Props) {
    return (
        <AppLayout title="Pasang Lowongan Baru">
            <div className="mx-auto max-w-3xl space-y-4">
                <Button asChild variant="ghost" size="sm" className="-ml-2">
                    <Link href="/employer/gigs">
                        <ArrowLeft className="size-4" />
                        <span>Kembali ke Lowongan Saya</span>
                    </Link>
                </Button>

                <Card className="rounded-3xl p-1 sm:p-3">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold tracking-[-0.03em]">Pasang Side Gig Baru</CardTitle>
                        <CardDescription>
                            Isi detail pekerjaan sambilan, lokasi atau sifat remote, dan kisaran bayarannya.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <GigForm
                            action="/employer/gigs"
                            method="post"
                            categories={categories}
                            submitLabel="Simpan Lowongan"
                            cancelHref="/employer/gigs"
                        />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
