/**
 * URL and subfolder resolution utilities for Sheba Solutions.
 * Supports running inside local XAMPP subfolders (/sheba_website/public)
 * as well as root domains on cPanel (https://shebasolutions.com).
 */

export function getBasePath(): string {
    if (typeof window === 'undefined') return '';
    if (typeof window.__BASE_PATH__ === 'string') {
        return window.__BASE_PATH__.replace(/\/+$/, '');
    }
    const match = window.location.pathname.match(/^(\/[^/]+\/public)(?:\/|$)/);
    return match ? match[1] : '';
}

export function toUrl(path?: string | null): string {
    if (!path) return '';

    const trimmed = path.trim();
    if (!trimmed) return '';

    if (/^(blob:|data:)/i.test(trimmed)) {
        return trimmed;
    }

    // Normalize mistakenly persisted localhost dev URLs to current environment base path
    let normalized = trimmed;
    if (/^https?:\/\//i.test(normalized)) {
        try {
            const parsed = new URL(normalized);
            const isLocalHost = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
            if (isLocalHost && /^\/(uploads|storage|images)\//i.test(parsed.pathname)) {
                normalized = parsed.pathname;
            } else {
                return normalized;
            }
        } catch {
            return normalized;
        }
    }

    if (/^\/\//.test(normalized)) {
        return normalized;
    }

    const base = getBasePath();
    const cleanPath = normalized.startsWith('/') ? normalized : `/${normalized}`;
    if (base && (cleanPath === base || cleanPath.startsWith(`${base}/`))) {
        return cleanPath;
    }

    return base ? `${base}${cleanPath}` : cleanPath;
}

export function isPathActive(currentUrl?: string | null, targetPath: string = '/', exact: boolean = false): boolean {
    const base = getBasePath();
    let normalizedCurrent = currentUrl || (typeof window !== 'undefined' ? window.location.pathname : '/');
    if (base && normalizedCurrent.startsWith(base)) {
        normalizedCurrent = normalizedCurrent.substring(base.length) || '/';
    }
    if (exact) {
        return normalizedCurrent === targetPath;
    }
    return targetPath === '/' ? normalizedCurrent === '/' : normalizedCurrent.startsWith(targetPath);
}
