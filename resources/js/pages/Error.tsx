import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
            <Head title={`${error.status} — Sambilan`} />
            <Card className="w-full max-w-md rounded-3xl text-center">
                <CardHeader className="items-center gap-3">
                    <Badge variant="highlight" className="font-mono text-sm">
                        HTTP {error.status}
                    </Badge>
                    <CardTitle className="text-xl tracking-[-0.02em]">Terjadi Kendala</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{error.message}</p>
                </CardContent>
                <CardFooter className="justify-center">
                    <Button asChild variant="ink">
                        <Link href="/">
                            <ArrowLeft className="size-4" />
                            <span>Kembali ke Beranda</span>
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
