<?php

namespace App\Http\Middleware;

use App\Services\Installer\InstallerState;
use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfInstalled
{
    /**
     * Block access to installation endpoints after the application has been installed.
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (! InstallerState::isInstalled()) {
            return $next($request);
        }

        if ($request->expectsJson() || ! $request->isMethod('GET')) {
            return response()->json([
                'message' => 'Sheba Solutions is already installed.',
            ], 403);
        }

        return Inertia::render('Installer/AlreadyInstalled', [
            'message' => 'Sheba Solutions is already installed.',
            'appUrl' => url('/'),
            'loginUrl' => url('/admin/login'),
        ])->toResponse($request)->setStatusCode(403);
    }
}

