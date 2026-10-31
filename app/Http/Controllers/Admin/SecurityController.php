<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\TwoFactorAuthService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SecurityController extends Controller
{
    public function __construct(
        protected TwoFactorAuthService $twoFactorService
    ) {}

    /**
     * Display the Security overview & 2FA management.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        $has2fa = $user->hasTwoFactorEnabled();

        $qrCodeSvg = null;
        $secretKey = null;

        if (! $has2fa && $request->session()->has('2fa.secret')) {
            $secretKey = $request->session()->get('2fa.secret');
            $qrCodeSvg = $this->twoFactorService->getQrCodeSvg('Sheba Solutions', $user->email, $secretKey);
        }

        return Inertia::render('Admin/Security/Index', [
            'has2fa' => $has2fa,
            'qrCodeSvg' => $qrCodeSvg,
            'secretKey' => $secretKey,
            'activeSessions' => [
                [
                    'ip_address' => $request->ip(),
                    'user_agent' => $request->userAgent() ?: 'Current Browser Session',
                    'is_current' => true,
                    'last_active' => now()->diffForHumans(),
                ],
            ],
        ]);
    }

    /**
     * Initialize 2FA enrollment.
     */
    public function enable(Request $request): RedirectResponse
    {
        $secret = $this->twoFactorService->generateSecretKey();
        $request->session()->put('2fa.secret', $secret);

        return redirect()->back()->with('info', 'Scan the QR code with your Google Authenticator or 1Password app to complete setup.');
    }

    /**
     * Confirm 2FA setup with user-supplied code.
     */
    public function confirm(Request $request): RedirectResponse
    {
        $secret = $request->session()->get('2fa.secret');
        if (! $secret) {
            return redirect()->back()->with('error', 'Two-factor session expired. Please try again.');
        }

        $validated = $request->validate([
            'code' => ['required', 'string'],
        ]);

        if (! $this->twoFactorService->verifyKey($secret, $validated['code'])) {
            return redirect()->back()->with('error', 'Invalid verification code. Please check your authenticator clock and try again.');
        }

        $recoveryCodes = $this->twoFactorService->generateRecoveryCodes();

        $user = $request->user();
        $user->forceFill([
            'two_factor_secret' => encrypt($secret),
            'two_factor_recovery_codes' => encrypt(json_encode($recoveryCodes)),
            'two_factor_confirmed_at' => now(),
        ])->save();

        $request->session()->forget('2fa.secret');

        return redirect()->back()->with('success', 'Two-factor authentication has been enabled successfully!');
    }

    /**
     * Disable 2FA.
     */
    public function disable(Request $request): RedirectResponse
    {
        $user = $request->user();
        $user->forceFill([
            'two_factor_secret' => null,
            'two_factor_recovery_codes' => null,
            'two_factor_confirmed_at' => null,
        ])->save();

        return redirect()->back()->with('success', 'Two-factor authentication disabled.');
    }
}
