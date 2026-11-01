/**
 * URL and subfolder resolution utilities for Sheba Solutions.
 * Supports running inside local XAMPP subfolders (/sheba_website/public)
 * as well as root domains on cPanel (https://shebasolutions.com).
 */

export function getBasePath(): string {
    if (typeof window === 'undefined') return '';
    if (typeof window.__BASE_PATH__ === 'string' && window.__BASE_PATH__.length > 0) {
        return window.__BASE_PATH__.replace(/\/+$/, '');
    }
    const match = window.location.pathname.match(/^(\/[^\/]+\/public)/);
    return match ? match[1] : '';
}

export function toUrl(path: string): string {
    const base = getBasePath();
    const cleanPath = path.startsWith('/') ? path : '/' + path;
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
