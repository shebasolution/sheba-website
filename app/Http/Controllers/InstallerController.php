<?php

namespace App\Http\Controllers;

use App\Services\Installer\ApplicationInstaller;
use App\Services\Installer\DatabaseConnectionTester;
use App\Services\Installer\SystemRequirementsChecker;
use DateTimeZone;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class InstallerController extends Controller
{
    public function __construct(
        protected SystemRequirementsChecker $requirementsChecker,
        protected DatabaseConnectionTester $dbTester,
        protected ApplicationInstaller $installer,
    ) {}

    /**
     * Step 1: Welcome screen.
     */
    public function welcome(): Response
    {
        return Inertia::render('Installer/Welcome', [
            'appName' => 'Sheba Solutions',
            'appVersion' => '2.0.0',
            'laravelVersion' => app()->version(),
            'phpVersion' => PHP_VERSION,
        ]);
    }

    /**
     * Step 2: Server requirements check.
     */
    public function requirements(Request $request): Response
    {
        $report = $this->requirementsChecker->check($request);

        return Inertia::render('Installer/Requirements', [
            'report' => $report,
        ]);
    }

    /**
     * Step 3: Database configuration screen.
     */
    public function database(Request $request): Response|RedirectResponse
    {
        $report = $this->requirementsChecker->check($request);
        if (! $report['can_proceed']) {
            return redirect()
                ->route('installer.requirements')
                ->with('error', 'Please resolve all mandatory server requirements before configuring the database.');
        }

        $saved = $request->session()->get('installer.database', []);

        return Inertia::render('Installer/Database', [
            'initial' => [
                'host' => $saved['host'] ?? 'localhost',
                'port' => (string) ($saved['port'] ?? '3306'),
                'database' => $saved['database'] ?? '',
                'username' => $saved['username'] ?? '',
                'has_saved_password' => ! empty($saved['password']),
            ],
        ]);
    }

    /**
     * Step 3 AJAX Action: Test database connection without mutating data.
     */
    public function testDatabase(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'host' => ['required', 'string', 'max:255', 'regex:/^[a-zA-Z0-9\.\-_:]+$/'],
            'port' => ['required', 'integer', 'between:1,65535'],
            'database' => ['required', 'string', 'max:128', 'regex:/^[a-zA-Z0-9_\-]+$/'],
            'username' => ['required', 'string', 'max:128'],
            'password' => ['nullable', 'string', 'max:255'],
        ]);

        $result = $this->dbTester->test([
            'connection' => 'mysql',
            'host' => $validated['host'],
            'port' => (int) $validated['port'],
            'database' => $validated['database'],
            'username' => $validated['username'],
            'password' => (string) ($validated['password'] ?? ''),
        ]);

        $statusCode = ($result['ok'] && ! $result['has_existing_data']) ? 200 : 422;

        return response()->json($result, $statusCode);
    }

    /**
     * Step 3 Submit: Validate and store database credentials in session.
     */
    public function saveDatabase(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'host' => ['required', 'string', 'max:255', 'regex:/^[a-zA-Z0-9\.\-_:]+$/'],
            'port' => ['required', 'integer', 'between:1,65535'],
            'database' => ['required', 'string', 'max:128', 'regex:/^[a-zA-Z0-9_\-]+$/'],
            'username' => ['required', 'string', 'max:128'],
            'password' => ['nullable', 'string', 'max:255'],
        ]);

        $dbConfig = [
            'connection' => 'mysql',
            'host' => $validated['host'],
            'port' => (int) $validated['port'],
            'database' => $validated['database'],
            'username' => $validated['username'],
            'password' => (string) ($validated['password'] ?? ''),
        ];

        $result = $this->dbTester->test($dbConfig);
        if (! $result['ok']) {
            return redirect()->back()->withErrors(['database' => $result['message']]);
        }

        if ($result['has_existing_data']) {
            return redirect()->back()->withErrors(['database' => $result['message']]);
        }

        $request->session()->put('installer.database', $dbConfig);

        return redirect()->route('installer.application');
    }

    /**
     * Step 4: Application configuration screen.
     */
    public function application(Request $request): Response|RedirectResponse
    {
        if (! $request->session()->has('installer.database')) {
            return redirect()->route('installer.database');
        }

        $detectedUrl = rtrim($request->getSchemeAndHttpHost().$request->getBaseUrl(), '/');
        $saved = $request->session()->get('installer.application', []);

        return Inertia::render('Installer/Application', [
            'initial' => [
                'app_name' => $saved['app_name'] ?? 'Sheba Solutions',
                'app_url' => $saved['app_url'] ?? $detectedUrl,
                'app_env' => $saved['app_env'] ?? 'production',
                'app_timezone' => $saved['app_timezone'] ?? 'Africa/Addis_Ababa',
                'app_locale' => $saved['app_locale'] ?? 'en',
                'app_debug' => false,
            ],
            'timezones' => DateTimeZone::listIdentifiers(),
            'locales' => [
                ['value' => 'en', 'label' => 'English (en)'],
                ['value' => 'am', 'label' => 'Amharic (am)'],
            ],
        ]);
    }

    /**
     * Step 4 Submit: Validate and store application configuration.
     */
    public function saveApplication(Request $request): RedirectResponse
    {
        if (! $request->session()->has('installer.database')) {
            return redirect()->route('installer.database');
        }

        $validated = $request->validate([
            'app_name' => ['required', 'string', 'min:2', 'max:100'],
            'app_url' => ['required', 'url', 'max:255'],
            'app_env' => ['required', 'in:production,staging'],
            'app_timezone' => ['required', 'string', 'timezone'],
            'app_locale' => ['required', 'in:en,am'],
            'app_debug' => ['nullable', 'boolean'],
        ]);

        // Never allow debug mode in production
        $debugMode = $validated['app_env'] === 'staging' ? (bool) ($validated['app_debug'] ?? false) : false;

        $request->session()->put('installer.application', [
            'app_name' => trim($validated['app_name']),
            'app_url' => rtrim($validated['app_url'], '/'),
            'app_env' => $validated['app_env'],
            'app_timezone' => $validated['app_timezone'],
            'app_locale' => $validated['app_locale'],
            'app_debug' => $debugMode,
        ]);

        return redirect()->route('installer.admin');
    }

    /**
     * Step 5: Administrator account screen.
     */
    public function admin(Request $request): Response|RedirectResponse
    {
        if (! $request->session()->has('installer.database')) {
            return redirect()->route('installer.database');
        }
        if (! $request->session()->has('installer.application')) {
            return redirect()->route('installer.application');
        }

        $saved = $request->session()->get('installer.admin', []);

        return Inertia::render('Installer/AdminAccount', [
            'initial' => [
                'name' => $saved['name'] ?? '',
                'email' => $saved['email'] ?? '',
            ],
        ]);
    }

    /**
     * Step 5 Submit: Validate and store administrator details in session.
     */
    public function saveAdmin(Request $request): RedirectResponse
    {
        if (! $request->session()->has('installer.application')) {
            return redirect()->route('installer.application');
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'string', 'email:rfc', 'max:180'],
            'password' => [
                'required',
                'string',
                'confirmed',
                Password::min(8)->letters()->mixedCase()->numbers()->symbols(),
            ],
        ]);

        $request->session()->put('installer.admin', [
            'name' => trim($validated['name']),
            'email' => strtolower(trim($validated['email'])),
            'password' => $validated['password'],
        ]);

        return redirect()->route('installer.install');
    }

    /**
     * Step 6: Review and execute installation screen.
     */
    public function installPage(Request $request): Response|RedirectResponse
    {
        $db = $request->session()->get('installer.database');
        $app = $request->session()->get('installer.application');
        $admin = $request->session()->get('installer.admin');

        if (! $db || ! $app || ! $admin) {
            return redirect()->route('installer.database');
        }

        return Inertia::render('Installer/InstallProcess', [
            'summary' => [
                'database_host' => $db['host'],
                'database_port' => $db['port'],
                'database_name' => $db['database'],
                'database_user' => $db['username'],
                'app_name' => $app['app_name'],
                'app_url' => $app['app_url'],
                'app_env' => $app['app_env'],
                'app_timezone' => $app['app_timezone'],
                'app_locale' => $app['app_locale'],
                'admin_name' => $admin['name'],
                'admin_email' => $admin['email'],
            ],
        ]);
    }

    /**
     * Step 6 Execution Endpoint: Runs installer steps safely server-side and locks wizard.
     */
    public function execute(Request $request): JsonResponse
    {
        $report = $this->requirementsChecker->check($request);
        if (! $report['can_proceed']) {
            return response()->json([
                'ok' => false,
                'message' => 'Mandatory server requirements are no longer satisfied.',
            ], 422);
        }

        $db = $request->session()->get('installer.database');
        $app = $request->session()->get('installer.application');
        $admin = $request->session()->get('installer.admin');

        if (! $db || ! $app || ! $admin) {
            return response()->json([
                'ok' => false,
                'message' => 'Installer session expired. Please review database and administrator configuration.',
            ], 422);
        }

        try {
            $result = $this->installer->install($db, $app, $admin);
            $request->session()->forget('installer');

            return response()->json([
                'ok' => true,
                'steps' => $result['steps'],
                'app_url' => $result['app_url'],
                'login_url' => $result['app_url'].'/admin/login',
                'admin_email' => $result['admin_email'],
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'ok' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }
}

