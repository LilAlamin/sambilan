import { Form, Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeftRight,
    Briefcase,
    CheckCircle2,
    ChevronDown,
    Compass,
    FileText,
    HelpCircle,
    Home,
    LayoutDashboard,
    LogOut,
    Menu,
    MessageSquare,
    PanelLeftClose,
    PanelLeftOpen,
    Plus,
    Sparkles,
    User as UserIcon,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';

import { SambilanMark } from '@/components/landing/LandingIllustrations';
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
    return <SambilanMark className="size-7 shrink-0 text-slate-950" />;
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
    title,
    currentUrl,
    notice,
    children,
}: {
    user: User;
    title?: string;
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
        <div className="flex min-h-screen w-full bg-background text-foreground">
            {/* Full-height Left Sidebar (Desktop) */}
            <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
                <Sidebar
                    collapsed={collapsed}
                    aria-label="Navigasi Pemberi Sambilan"
                    className="rounded-none border-r border-sidebar-border bg-white p-0 ring-0"
                >
                    <SidebarHeader
                        className={
                            collapsed
                                ? 'h-16 justify-center border-b border-sidebar-border px-0 pt-0'
                                : 'h-16 border-b border-sidebar-border px-4 pt-0'
                        }
                    >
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
                                        Pemberi Sambilan
                                    </span>
                                </div>
                            )}
                        </Link>
                    </SidebarHeader>

                    <div
                        className={
                            collapsed
                                ? 'flex flex-1 flex-col items-center gap-5 px-2 py-4'
                                : 'flex flex-1 flex-col gap-5 px-3 py-4'
                        }
                    >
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
                            <SidebarItem asChild active={isRouteActive(currentUrl, '/bantuan', true)}>
                                <Link href="/bantuan" title={collapsed ? 'Bantuan & FAQ' : undefined}>
                                    <HelpCircle />
                                    {!collapsed && <span className="flex-1 truncate">Bantuan &amp; FAQ</span>}
                                </Link>
                            </SidebarItem>
                        </SidebarFooter>
                    </div>
                </Sidebar>
            </aside>

            {/* Right Main Column: Sticky Top Header + Content */}
            <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        {/* Desktop sidebar collapse button */}
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setCollapsed((prev) => !prev)}
                            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
                            title={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
                            className="hidden lg:inline-flex"
                        >
                            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
                        </Button>

                        {/* Mobile menu + brand */}
                        <div className="flex items-center gap-2 lg:hidden">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Menu Pemberi Sambilan"
                                    >
                                        <Menu className="size-5" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-56">
                                    <DropdownMenuLabel>Workspace Pemberi Sambilan</DropdownMenuLabel>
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
                                    <DropdownMenuItem asChild>
                                        <Link href="/bantuan">
                                            <HelpCircle className="size-4" />
                                            <span>Bantuan &amp; FAQ</span>
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            <Link href="/employer/dashboard" className="flex items-center gap-2 font-bold">
                                <BrandMark />
                                <span className="hidden text-sm tracking-tight sm:inline">Sambilan</span>
                            </Link>
                        </div>

                        <Separator orientation="vertical" className="hidden h-5 lg:block" />

                        <div className="flex min-w-0 items-center gap-2.5">
                            <span className="truncate text-sm font-semibold tracking-[-0.01em] text-foreground sm:text-[15px]">
                                {title ?? 'Dashboard Pemberi Sambilan'}
                            </span>
                            <Badge variant="soft" className="hidden xl:inline-flex">
                                <StatusDot tone="brand" />
                                Pemberi Sambilan
                            </Badge>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                        <Button asChild size="sm">
                            <Link href="/employer/gigs/create">
                                <Plus className="size-4" />
                                <span className="hidden sm:inline">Pasang Sambilan</span>
                            </Link>
                        </Button>

                        <Form action="/mode-switches" method="post" className="hidden md:block">
                            {({ processing }) => (
                                <>
                                    <input type="hidden" name="mode" value="seeker" />
                                    <Button type="submit" variant="outline" size="sm" disabled={processing}>
                                        <ArrowLeftRight className="size-3.5" />
                                        <span>Ke Pencari Sambilan</span>
                                    </Button>
                                </>
                            )}
                        </Form>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="gap-2 pr-2 pl-1.5">
                                    <Avatar className="size-7">
                                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                    </Avatar>
                                    <span className="hidden max-w-28 truncate sm:inline">{user.name}</span>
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
                                        <span>Profil &amp; Usaha</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/mode-switches" method="post" data={{ mode: 'seeker' }} as="button">
                                        <ArrowLeftRight className="size-4" />
                                        <span>Ke Mode Pencari Sambilan</span>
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
                    </div>
                </header>

                <div className="flex flex-1 flex-col px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
                    {notice && (
                        <div className="mb-5">
                            <Alert variant="soft" role="status" aria-live="polite">
                                <CheckCircle2 />
                                <AlertDescription>{notice}</AlertDescription>
                            </Alert>
                        </div>
                    )}

                    <main className="flex-1 pb-8">{children}</main>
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
                <EmployerShell user={user} title={title} currentUrl={page.url} notice={notice}>
                    {children}
                </EmployerShell>
            </>
        );
    }

    const seekerLinks = user
        ? [
              { href: '/dashboard', label: 'Beranda', icon: Home, exact: true },
              { href: '/gigs', label: 'Cari Sambilan', icon: Compass, exact: false },
              { href: '/applications', label: 'Lamaran Saya', icon: FileText, exact: false },
              { href: '/chat', label: 'Chat', icon: MessageSquare, exact: false },
          ]
        : [
              { href: '/', label: 'Beranda', icon: Home, exact: true },
              { href: '/gigs', label: 'Cari Sambilan', icon: Compass, exact: false },
              { href: '/cara-kerja', label: 'Cara Kerja', icon: Sparkles, exact: true },
              { href: '/untuk-pemberi-gig', label: 'Pemberi Sambilan', icon: Briefcase, exact: true },
              { href: '/bantuan', label: 'Bantuan', icon: HelpCircle, exact: true },
          ];

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
            {title && <Head title={`${title} — Sambilan`} />}

            <header className="sticky top-0 z-30 bg-background/80 pt-3 pb-2 backdrop-blur-md">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <Navbar aria-label="Navigasi utama">
                        <NavbarBrand asChild>
                            <Link href={user ? '/dashboard' : '/'}>
                                <BrandMark />
                                <span>Sambilan</span>
                            </Link>
                        </NavbarBrand>

                        <NavbarLinks>
                            {seekerLinks.map((item) => (
                                <NavbarLink
                                    key={item.href}
                                    asChild
                                    active={isRouteActive(page.url, item.href, item.exact)}
                                >
                                    <Link href={item.href}>{item.label}</Link>
                                </NavbarLink>
                            ))}
                        </NavbarLinks>

                        <NavbarActions>
                            {user ? (
                                <>
                                    <Badge variant="soft" className="hidden xl:inline-flex">
                                        <StatusDot tone="brand" />
                                        Pencari Sambilan
                                    </Badge>

                                    <Form action="/mode-switches" method="post" className="hidden sm:block">
                                        {({ processing }) => (
                                            <>
                                                <input type="hidden" name="mode" value="employer" />
                                                <Button type="submit" variant="outline" size="sm" disabled={processing}>
                                                    <ArrowLeftRight className="size-3.5" />
                                                    <span>Ke Pemberi Sambilan</span>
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
                                                    <span>Ke Mode Pemberi Sambilan</span>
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
                                    <Button asChild variant="ink" size="sm">
                                        <Link href="/register">Mulai Gratis</Link>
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

            <footer className="border-t border-border/80 bg-card">
                <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
                    <div className="flex items-center gap-2 font-semibold text-foreground">
                        <SambilanMark className="size-5 text-foreground" />
                        <span>Sambilan</span>
                        <span className="font-normal text-muted-foreground">
                            &middot; Soloraya &amp; Remote se-Indonesia
                        </span>
                    </div>
                    <p>
                        &copy; {new Date().getFullYear()} Sambilan. Satu akun untuk mencari &amp; membuka kerja
                        sambilan.
                    </p>
                </div>
            </footer>
        </div>
    );
}
