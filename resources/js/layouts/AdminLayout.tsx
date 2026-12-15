import { Head, Link, usePage } from '@inertiajs/react';
import {
    Briefcase,
    ChevronDown,
    Compass,
    ExternalLink,
    FolderKanban,
    LayoutDashboard,
    LogOut,
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    ShieldCheck,
    Users,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';

import { SambilanMark } from '@/components/landing/LandingIllustrations';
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
import { Separator } from '@/components/ui/separator';
import { Sidebar, SidebarFooter, SidebarHeader, SidebarItem, SidebarSection } from '@/components/ui/sidebar';
import type { SharedProps } from '@/types';

interface AdminLayoutProps {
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

function isRouteActive(currentUrl: string, href: string, exact = false): boolean {
    const pathname = currentUrl.split('?')[0] ?? '/';
    if (exact) {
        return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminLayout({ title, children }: AdminLayoutProps) {
    const page = usePage<SharedProps>();
    const user = page.props.auth?.user;
    const toast = typeof page.flash?.toast === 'string' ? page.flash.toast : null;
    const [collapsed, setCollapsed] = useState(false);

    const navLinks = [
        { href: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
        { href: '/admin/users', label: 'Pengguna', icon: Users, exact: false },
        { href: '/admin/gigs', label: 'Moderasi Lowongan', icon: Briefcase, exact: false },
        { href: '/admin/categories', label: 'Master Kategori', icon: FolderKanban, exact: false },
    ];

    return (
        <div className="flex min-h-screen w-full bg-background text-foreground">
            {title && <Head title={`${title} — Super Admin Sambilan`} />}

            {/* Left Collapsible Sidebar (Desktop) */}
            <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
                <Sidebar
                    collapsed={collapsed}
                    aria-label="Navigasi Super Admin"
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
                            href="/admin/dashboard"
                            className="flex min-w-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                        >
                            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white shadow-xs">
                                <SambilanMark className="size-4" />
                            </span>
                            {!collapsed && (
                                <div className="min-w-0">
                                    <span className="block truncate text-[15px] font-bold tracking-[-0.02em]">
                                        Sambilan
                                    </span>
                                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">
                                        Super Admin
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
                        <SidebarSection label="Panel Kendali">
                            {navLinks.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <SidebarItem
                                        key={item.href}
                                        asChild
                                        active={isRouteActive(page.url, item.href, item.exact)}
                                    >
                                        <Link href={item.href} title={collapsed ? item.label : undefined}>
                                            <Icon className="size-4" />
                                            {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                                        </Link>
                                    </SidebarItem>
                                );
                            })}
                        </SidebarSection>

                        <SidebarSection label="Tautan Publik">
                            <SidebarItem asChild>
                                <Link href="/gigs" title={collapsed ? 'Lihat Halaman Publik' : undefined}>
                                    <Compass className="size-4" />
                                    {!collapsed && <span className="flex-1 truncate">Lihat Halaman Publik</span>}
                                </Link>
                            </SidebarItem>
                        </SidebarSection>

                        <SidebarFooter className="pt-2">
                            <Separator className="mb-1" />
                            <SidebarItem asChild>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    title={collapsed ? 'Keluar' : undefined}
                                    className="w-full text-destructive"
                                >
                                    <LogOut className="size-4" />
                                    {!collapsed && <span className="flex-1 truncate text-left">Keluar</span>}
                                </Link>
                            </SidebarItem>
                        </SidebarFooter>
                    </div>
                </Sidebar>
            </aside>

            {/* Main Content Column */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setCollapsed((prev) => !prev)}
                            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
                            className="hidden lg:inline-flex"
                        >
                            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
                        </Button>

                        {/* Mobile Drawer Menu */}
                        <div className="flex items-center gap-2 lg:hidden">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button type="button" variant="ghost" size="icon-sm" aria-label="Menu Super Admin">
                                        <Menu className="size-5" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-56">
                                    <DropdownMenuLabel>Panel Super Admin</DropdownMenuLabel>
                                    {navLinks.map((item) => (
                                        <DropdownMenuItem key={item.href} asChild>
                                            <Link href={item.href}>
                                                <item.icon className="size-4" />
                                                <span>{item.label}</span>
                                            </Link>
                                        </DropdownMenuItem>
                                    ))}
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/gigs">
                                            <Compass className="size-4" />
                                            <span>Lihat Halaman Publik</span>
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            <Link href="/admin/dashboard" className="flex items-center gap-2 font-bold">
                                <span className="inline-flex size-8 items-center justify-center rounded-xl bg-slate-950 text-white">
                                    <SambilanMark className="size-4" />
                                </span>
                                <span className="hidden text-sm tracking-tight sm:inline">Sambilan</span>
                            </Link>
                        </div>

                        <Separator orientation="vertical" className="hidden h-5 lg:block" />

                        <div className="flex min-w-0 items-center gap-2.5">
                            <span className="truncate text-sm font-semibold tracking-[-0.01em] text-foreground sm:text-[15px]">
                                {title ?? 'Overview Platform'}
                            </span>
                            <Badge variant="highlight" className="hidden xl:inline-flex">
                                <ShieldCheck className="size-3" />
                                Super Admin
                            </Badge>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                        <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
                            <Link href="/gigs">
                                <span>Halaman Publik</span>
                                <ExternalLink className="size-3.5" />
                            </Link>
                        </Button>

                        {user && (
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
                                    <DropdownMenuItem asChild variant="destructive">
                                        <Link href="/logout" method="post" as="button">
                                            <LogOut className="size-4" />
                                            <span>Keluar</span>
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                </header>

                {toast && (
                    <div className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-2.5 rounded-2xl bg-soft px-4 py-3 text-sm font-medium text-soft-foreground ring-1 ring-primary/15">
                            <StatusDot tone="brand" />
                            <span>{toast}</span>
                        </div>
                    </div>
                )}

                <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
            </div>
        </div>
    );
}
