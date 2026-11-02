import '../css/app.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import axios from 'axios';
import { getBasePath } from './lib/url';
import { applyBrandColorToDOM, applyBrandTextColorToDOM } from './hooks/useTheme';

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

    // Intercept router.visit directly to ensure all form posts and links prefix basePath
    const originalVisit = router.visit.bind(router);
    (router as any).visit = (url: any, options: any = {}) => {
        let finalUrl = url;
        if (typeof url === 'string') {
            if (url.startsWith('/') && !url.startsWith(basePath)) {
                finalUrl = `${basePath}${url}`;
            }
        } else if (url instanceof URL) {
            if (url.origin === window.location.origin && !url.pathname.startsWith(basePath)) {
                url.pathname = `${basePath}${url.pathname}`;
                finalUrl = url;
            }
        }
        return originalVisit(finalUrl, options);
    };

    // Intercept Inertia visits event as additional safeguard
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
        if (typeof window !== 'undefined') {
            const serverBrand = (props.initialPage.props as any)?.company?.brand_color;
            const savedBrand = localStorage.getItem('sheba_brand_color');
            const activeBrand = savedBrand || serverBrand || '#107f77';
            applyBrandColorToDOM(activeBrand);

            const serverText = (props.initialPage.props as any)?.company?.brand_text_color;
            const savedText = localStorage.getItem('sheba_brand_text_color');
            const activeText = savedText || serverText || '#ffffff';
            applyBrandTextColorToDOM(activeText);
        }
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    progress: {
        color: '#107f77',
        showSpinner: true,
    },
});

