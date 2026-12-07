import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Theme = 'light' | 'dark';

const THEME_EVENT = 'dens-theme-change';

function readTheme(): Theme {
    if (typeof document === 'undefined') {
        return 'light';
    }

    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyTheme(next: Theme) {
    document.documentElement.classList.toggle('dark', next === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
        meta.setAttribute('content', next === 'dark' ? '#0b0d0d' : '#008c8d');
    }
    try {
        localStorage.setItem('dens-theme', next);
    } catch {
        // Ignore storage errors in restricted browsing contexts.
    }
    window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: next }));
}

interface ThemeToggleProps {
    className?: string;
    showLabel?: boolean;
}

export default function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
    const [theme, setTheme] = useState<Theme>('light');

    useEffect(() => {
        setTheme(readTheme());

        const onThemeEvent = (event: Event) => {
            const custom = event as CustomEvent<Theme>;
            setTheme(custom.detail ?? readTheme());
        };
        const onStorage = (event: StorageEvent) => {
            if (event.key === 'dens-theme') {
                const next: Theme = event.newValue === 'dark' ? 'dark' : 'light';
                document.documentElement.classList.toggle('dark', next === 'dark');
                setTheme(next);
            }
        };

        window.addEventListener(THEME_EVENT, onThemeEvent);
        window.addEventListener('storage', onStorage);
        return () => {
            window.removeEventListener(THEME_EVENT, onThemeEvent);
            window.removeEventListener('storage', onStorage);
        };
    }, []);

    const toggle = () => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        setTheme(next);
    };

    const label = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';

    if (showLabel) {
        return (
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={toggle}
                aria-label={label}
                aria-pressed={theme === 'dark'}
                className={cn('justify-start', className)}
            >
                {theme === 'dark' ? <Sun className="size-4 text-primary" /> : <Moon className="size-4 text-primary" />}
                <span>{label}</span>
            </Button>
        );
    }

    return (
        <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={toggle}
            aria-label={label}
            aria-pressed={theme === 'dark'}
            title={label}
            className={cn('border-border/80 bg-surface text-foreground hover:bg-accent', className)}
        >
            {theme === 'dark' ? <Sun className="size-4 text-primary" /> : <Moon className="size-4 text-primary" />}
        </Button>
    );
}
