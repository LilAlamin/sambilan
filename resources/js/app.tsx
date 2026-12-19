import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { configureEcho } from '@laravel/echo-react';

export const reverbConfigured = Boolean(import.meta.env.VITE_REVERB_APP_KEY?.trim());

if (reverbConfigured) {
    configureEcho({
        broadcaster: 'reverb',
        namespace: false,
    });
} else {
    configureEcho({
        broadcaster: 'null',
        namespace: false,
    });
}

void createInertiaApp({
    serverHead: true,
    progress: {
        color: '#4b6bfb',
    },
});
