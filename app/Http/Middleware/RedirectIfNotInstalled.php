<?php

namespace App\Http\Middleware;

use App\Services\Installer\InstallerState;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfNotInstalled
{
    /**
     * Redirect all non-installer traffic to /install until installation completes.
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (InstallerState::isInstalled()) {
            return $next($request);
        }

        if (
            $request->is('install') ||
            $request->is('install/*') ||
            $request->is('up')
        ) {
            return $next($request);
        }

        if ($request->expectsJson() || $request->is('api/*')) {
            return response()->json([
                'message' => 'Application is not installed yet.',
                'install_url' => url('/install'),
            ], 503);
        }

        return redirect('/install');
    }
}

