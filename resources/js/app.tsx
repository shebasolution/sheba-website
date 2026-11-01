import '../css/app.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import axios from 'axios';
import { getBasePath } from './lib/url';

declare global {
    interface Window {
        __BASE_PATH__?: string;
        __BASE_URL__?: string;
    }
}

const basePath = getBasePath();

if (basePath) {
    // Intercept Axios requests (e.g. AI Chat, Quote Wizard) to route through subfolder
    axios.interceptors.request.use((config) => {
        if (config.url && config.url.startsWith('/') && !config.url.startsWith(basePath)) {
            config.url = `${basePath}${config.url}`;
        }
        return config;
    });

    // Intercept Inertia visits (e.g. <Link href="/services">, router.visit, form.post)
    router.on('before', (event) => {
        const visit = event.detail.visit;
        if (visit && visit.url) {
            try {
                const currentUrl = visit.url instanceof URL ? visit.url : new URL(visit.url, window.location.origin);
                if (currentUrl.origin === window.location.origin && !currentUrl.pathname.startsWith(basePath)) {
                    currentUrl.pathname = `${basePath}${currentUrl.pathname.startsWith('/') ? currentUrl.pathname : '/' + currentUrl.pathname}`;
                    visit.url = currentUrl;
                }
            } catch (e) {
                // Ignore URL parsing errors for non-standard schemes
            }
        }
    });
}

const appName = import.meta.env.VITE_APP_NAME || 'Sheba Solutions';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx')
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    progress: {
        color: '#f59e0b',
        showSpinner: true,
    },
});

