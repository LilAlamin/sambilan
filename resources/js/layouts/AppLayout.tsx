import { Form, Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeftRight,
    Briefcase,
    CheckCircle2,
    ChevronDown,
    Compass,
    FileText,
    LayoutDashboard,
    LogOut,
    MessageSquare,
    PanelLeftClose,
    PanelLeftOpen,
    Plus,
    User as UserIcon,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';

import ThemeToggle from '@/components/ThemeToggle';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Footer,
    FooterBottom,
    FooterBrand,
    FooterColumn,
    FooterColumns,
    FooterLink,
    FooterTop,
} from '@/components/ui/footer';
import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarLinks, NavbarMenu } from '@/components/ui/navbar';
import { Separator } from '@/components/ui/separator';
import { Sidebar, SidebarFooter, SidebarHeader, SidebarItem, SidebarSection } from '@/components/ui/sidebar';
import type { SharedProps, User } from '@/types';

interface AppLayoutProps {
    title?: string;
    children: ReactNode;
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function BrandMark() {
    return (
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground shadow-xs">
            S
        </span>
    );
}

function isRouteActive(currentUrl: string, path: string, exact = false): boolean {
    const pathname = currentUrl.split('?')[0] ?? '/';
    if (exact) {
        return pathname === path;
    }

    return pathname === path || pathname.startsWith(`${path}/`);
}

function EmployerShell({
    user,
    currentUrl,
    notice,
    children,
}: {
    user: User;
    currentUrl: string;
    notice: string | null;
    children: ReactNode;
}) {
    const [collapsed, setCollapsed] = useState(false);

    const workspaceLinks = [
        { href: '/employer/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
        { href: '/employer/gigs', label: 'Kelola Lowongan', icon: Briefcase, exact: false },
        { href: '/chat', label: 'Chat', icon: MessageSquare, exact: false },
    ];

    const secondaryLinks = [
        { href: '/gigs', label: 'Jelajahi Publik', icon: Compass, exact: false },
        { href: '/profile', label: 'Profil & Usaha', icon: UserIcon, exact: true },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="sticky top-0 z-30 bg-background/85 px-4 pt-3 pb-2 backdrop-blur-md lg:hidden">
                <Navbar>
                    <NavbarBrand asChild>
                        <Link href="/employer/dashboard">
                            <BrandMark />
                            <span>Sambilan</span>
                        </Link>
                    </NavbarBrand>

                    <NavbarActions>
                        <ThemeToggle />
                        <Button asChild size="sm">
                            <Link href="/employer/gigs/create">
                                <Plus className="size-4" />
                                <span className="hidden sm:inline">Pasang Gig</span>
                            </Link>
                        </Button>
                        <NavbarMenu label="Menu Pemberi Gig">
                            <DropdownMenuLabel>Mode Pemberi Gig</DropdownMenuLabel>
                            {workspaceLinks.map((item) => (
                                <DropdownMenuItem key={item.href} asChild>
                                    <Link href={item.href}>
                                        <item.icon className="size-4" />
                                        <span>{item.label}</span>
                                    </Link>
                                </DropdownMenuItem>
                            ))}
                            <DropdownMenuSeparator />
                            {secondaryLinks.map((item) => (
                                <DropdownMenuItem key={item.href} asChild>
                                    <Link href={item.href}>
                                        <item.icon className="size-4" />
                                        <span>{item.label}</span>
                                    </Link>
                                </DropdownMenuItem>
                            ))}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href="/mode-switches" method="post" data={{ mode: 'seeker' }} as="button">
                                    <ArrowLeftRight className="size-4" />
                                    <span>Ke Pencari Gig</span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild variant="destructive">
                                <Link href="/logout" method="post" as="button">
                                    <LogOut className="size-4" />
                                    <span>Keluar</span>
                                </Link>
                            </DropdownMenuItem>
                        </NavbarMenu>
                    </NavbarActions>
                </Navbar>
            </header>

            <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-4 sm:px-6 lg:py-6">
                <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] shrink-0 lg:block">
                    <Sidebar collapsed={collapsed} aria-label="Navigasi Pemberi Gig" className="shadow-panel">
                        <SidebarHeader className={collapsed ? 'flex-col gap-2 px-0' : 'justify-between'}>
                            <Link
                                href="/employer/dashboard"
                                className="flex min-w-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                            >
                                <BrandMark />
                                {!collapsed && (
                                    <div className="min-w-0">
                                        <span className="block truncate text-[15px] font-bold tracking-[-0.02em]">
                                            Sambilan
                                        </span>
                                        <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                                            Pemberi Gig
                                        </span>
                                    </div>
                                )}
                            </Link>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                onClick={() => setCollapsed((prev) => !prev)}
                                aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
                                title={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
                            >
                                {collapsed ? (
                                    <PanelLeftOpen className="size-4" />
                                ) : (
                                    <PanelLeftClose className="size-4" />
                                )}
                            </Button>
                        </SidebarHeader>

                        <div className={collapsed ? 'flex justify-center' : 'px-1'}>
                            <Button
                                asChild
                                size={collapsed ? 'icon' : 'default'}
                                className={collapsed ? 'size-10' : 'w-full'}
                            >
                                <Link
                                    href="/employer/gigs/create"
                                    aria-label="Pasang Gig Baru"
                                    title={collapsed ? 'Pasang Gig Baru' : undefined}
                                >
                                    <Plus className="size-4" />
                                    {!collapsed && <span>Pasang Gig</span>}
                                </Link>
                            </Button>
                        </div>

                        <SidebarSection label="Workspace">
                            {workspaceLinks.map((item) => {
                                const active = isRouteActive(currentUrl, item.href, item.exact);
                                const Icon = item.icon;
                                return (
                                    <SidebarItem key={item.href} asChild active={active}>
                                        <Link href={item.href} title={collapsed ? item.label : undefined}>
                                            <Icon />
                                            {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                                        </Link>
                                    </SidebarItem>
                                );
                            })}
                        </SidebarSection>

                        <SidebarSection label="Lainnya">
                            {secondaryLinks.map((item) => {
                                const active = isRouteActive(currentUrl, item.href, item.exact);
                                const Icon = item.icon;
                                return (
                                    <SidebarItem key={item.href} asChild active={active}>
                                        <Link href={item.href} title={collapsed ? item.label : undefined}>
                                            <Icon />
                                            {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                                        </Link>
                                    </SidebarItem>
                                );
                            })}
                        </SidebarSection>

                        <SidebarFooter className="pt-2">
                            <Separator className="mb-1" />

                            <div
                                className={collapsed ? 'flex flex-col items-center gap-2' : 'flex flex-col gap-2 px-1'}
                            >
                                <Form action="/mode-switches" method="post" className="w-full">
                                    {({ processing }) => (
                                        <>
                                            <input type="hidden" name="mode" value="seeker" />
                                            <Button
                                                type="submit"
                                                variant="soft"
                                                size={collapsed ? 'icon-sm' : 'sm'}
                                                disabled={processing}
                                                title="Beralih ke Mode Pencari Gig"
                                                aria-label="Beralih ke Mode Pencari Gig"
                                                className={collapsed ? 'mx-auto flex' : 'w-full justify-start'}
                                            >
                                                <ArrowLeftRight className="size-3.5" />
                                                {!collapsed && <span>Ke Pencari Gig</span>}
                                            </Button>
                                        </>
                                    )}
                                </Form>

                                <ThemeToggle showLabel={!collapsed} className={collapsed ? 'mx-auto' : 'w-full'} />
                            </div>

                            <div
                                className={
                                    collapsed
                                        ? 'flex flex-col items-center gap-1 pt-1'
                                        : 'mt-1 flex items-center justify-between gap-2 rounded-2xl bg-card px-2.5 py-2 ring-1 ring-border/70'
                                }
                            >
                                <Link
                                    href="/profile"
                                    className="flex min-w-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    title={user.name}
                                >
                                    <Avatar className="size-7">
                                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                    </Avatar>
                                    {!collapsed && (
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-foreground">
                                                {user.name}
                                            </p>
                                            <p className="truncate text-[11px] text-muted-foreground">{user.email}</p>
                                        </div>
                                    )}
                                </Link>

                                <Button asChild variant="ghost" size="icon-sm">
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        aria-label="Keluar"
                                        title="Keluar"
                                        className="text-muted-foreground hover:text-destructive"
                                    >
                                        <LogOut className="size-4" />
                                    </Link>
                                </Button>
                            </div>
                        </SidebarFooter>
                    </Sidebar>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    {notice && (
                        <div className="mb-5">
                            <Alert variant="soft" role="status" aria-live="polite">
                                <CheckCircle2 />
                                <AlertDescription>{notice}</AlertDescription>
                            </Alert>
                        </div>
                    )}

                    <main className="flex-1 pb-10">{children}</main>
                </div>
            </div>
        </div>
    );
}

export default function AppLayout({ title, children }: AppLayoutProps) {
    const page = usePage<SharedProps>();
    const user = page.props.auth?.user ?? null;
    const isEmployer = user?.active_mode === 'employer';
    const flashToast = typeof page.flash?.toast === 'string' ? page.flash.toast : null;
    const statusMessage = typeof page.props.status === 'string' ? page.props.status : null;
    const notice = flashToast ?? statusMessage;

    if (user && isEmployer) {
        return (
            <>
                {title && <Head title={`${title} — Sambilan`} />}
                <EmployerShell user={user} currentUrl={page.url} notice={notice}>
                    {children}
                </EmployerShell>
            </>
        );
    }

    const seekerLinks = user
        ? [
              { href: '/gigs', label: 'Cari Side Gig', icon: Compass },
              { href: '/applications', label: 'Lamaran Saya', icon: FileText },
              { href: '/chat', label: 'Chat', icon: MessageSquare },
          ]
        : [{ href: '/gigs', label: 'Cari Side Gig', icon: Compass }];

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
            {title && <Head title={`${title} — Sambilan`} />}

            <header className="sticky top-0 z-30 bg-background/80 pt-3 pb-2 backdrop-blur-md">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <Navbar aria-label="Navigasi utama">
                        <NavbarBrand asChild>
                            <Link href="/">
                                <BrandMark />
                                <span>Sambilan</span>
                            </Link>
                        </NavbarBrand>

                        <NavbarLinks>
                            {seekerLinks.map((item) => (
                                <NavbarLink key={item.href} asChild active={isRouteActive(page.url, item.href)}>
                                    <Link href={item.href}>{item.label}</Link>
                                </NavbarLink>
                            ))}
                        </NavbarLinks>

                        <NavbarActions>
                            <ThemeToggle />

                            {user ? (
                                <>
                                    <Badge variant="soft" className="hidden lg:inline-flex">
                                        <StatusDot tone="brand" />
                                        Pencari Gig
                                    </Badge>

                                    <Form action="/mode-switches" method="post" className="hidden sm:block">
                                        {({ processing }) => (
                                            <>
                                                <input type="hidden" name="mode" value="employer" />
                                                <Button type="submit" variant="outline" size="sm" disabled={processing}>
                                                    <ArrowLeftRight className="size-3.5" />
                                                    <span>Ke Pemberi Gig</span>
                                                </Button>
                                            </>
                                        )}
                                    </Form>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="sm" className="gap-2 pr-2.5 pl-1.5">
                                                <Avatar className="size-7">
                                                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                                </Avatar>
                                                <span className="hidden max-w-28 truncate md:inline">{user.name}</span>
                                                <ChevronDown className="size-3.5 text-muted-foreground" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-56">
                                            <DropdownMenuLabel>
                                                <span className="block truncate font-sans text-xs font-semibold tracking-normal text-foreground normal-case">
                                                    {user.name}
                                                </span>
                                                <span className="block truncate font-sans text-[11px] font-normal tracking-normal text-muted-foreground normal-case">
                                                    {user.email}
                                                </span>
                                            </DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem asChild>
                                                <Link href="/profile">
                                                    <UserIcon className="size-4" />
                                                    <span>Profil &amp; Keahlian</span>
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild>
                                                <Link
                                                    href="/mode-switches"
                                                    method="post"
                                                    data={{ mode: 'employer' }}
                                                    as="button"
                                                >
                                                    <ArrowLeftRight className="size-4" />
                                                    <span>Ke Mode Pemberi Gig</span>
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem asChild variant="destructive">
                                                <Link href="/logout" method="post" as="button">
                                                    <LogOut className="size-4" />
                                                    <span>Keluar</span>
                                                </Link>
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </>
                            ) : (
                                <>
                                    <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                                        <Link href="/login">Masuk</Link>
                                    </Button>
                                    <Button asChild size="sm">
                                        <Link href="/register">Daftar</Link>
                                    </Button>
                                </>
                            )}

                            <NavbarMenu label="Menu navigasi">
                                {seekerLinks.map((item) => (
                                    <DropdownMenuItem key={item.href} asChild>
                                        <Link href={item.href}>
                                            <item.icon className="size-4" />
                                            <span>{item.label}</span>
                                        </Link>
                                    </DropdownMenuItem>
                                ))}
                                {!user && (
                                    <>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem asChild>
                                            <Link href="/login">Masuk</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild>
                                            <Link href="/register">Daftar Akun</Link>
                                        </DropdownMenuItem>
                                    </>
                                )}
                            </NavbarMenu>
                        </NavbarActions>
                    </Navbar>
                </div>
            </header>

            {notice && (
                <div className="mx-auto mt-3 w-full max-w-6xl px-4 sm:px-6">
                    <Alert variant="soft" role="status" aria-live="polite">
                        <CheckCircle2 />
                        <AlertDescription>{notice}</AlertDescription>
                    </Alert>
                </div>
            )}

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>

            <div className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
                <Footer className="gap-8 rounded-3xl p-6 sm:p-8">
                    <FooterTop className="gap-8">
                        <FooterBrand className="gap-3">
                            <Link
                                href="/"
                                className="flex items-center gap-2.5 text-[15px] font-bold tracking-[-0.02em]"
                            >
                                <BrandMark />
                                <span>Sambilan</span>
                            </Link>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Platform side gig lokal &amp; freelance remote. Satu akun untuk melamar pekerjaan
                                sambilan maupun merekrut pekerja harian.
                            </p>
                        </FooterBrand>

                        <FooterColumns className="sm:grid-cols-3">
                            <FooterColumn title="Pencari Gig">
                                <FooterLink asChild>
                                    <Link href="/gigs">Jelajahi Lowongan</Link>
                                </FooterLink>
                                <FooterLink asChild>
                                    <Link href="/applications">Progress Lamaran</Link>
                                </FooterLink>
                                <FooterLink asChild>
                                    <Link href="/chat">Pesan &amp; Chat</Link>
                                </FooterLink>
                            </FooterColumn>

                            <FooterColumn title="Pemberi Gig">
                                <FooterLink asChild>
                                    <Link href="/employer/dashboard">Dashboard Perekrutan</Link>
                                </FooterLink>
                                <FooterLink asChild>
                                    <Link href="/employer/gigs/create">Pasang Side Gig</Link>
                                </FooterLink>
                                <FooterLink asChild>
                                    <Link href="/employer/gigs">Kelola Lowongan</Link>
                                </FooterLink>
                            </FooterColumn>

                            <FooterColumn title="Akun">
                                {user ? (
                                    <FooterLink asChild>
                                        <Link href="/profile">Profil &amp; Keahlian</Link>
                                    </FooterLink>
                                ) : (
                                    <>
                                        <FooterLink asChild>
                                            <Link href="/login">Masuk</Link>
                                        </FooterLink>
                                        <FooterLink asChild>
                                            <Link href="/register">Daftar Akun</Link>
                                        </FooterLink>
                                    </>
                                )}
                            </FooterColumn>
                        </FooterColumns>
                    </FooterTop>

                    <FooterBottom className="pt-5">
                        <p>&copy; {new Date().getFullYear()} Sambilan. Kerja sambilan fleksibel.</p>
                        <p className="font-mono text-xs">Mars Green &middot; Lake &amp; Klein Blue</p>
                    </FooterBottom>
                </Footer>
            </div>
        </div>
    );
}
