<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        Role::firstOrCreate(['name' => 'super_admin', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'editor', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'sales', 'guard_name' => 'web']);

        $hashedPassword = Hash::make('password');

        $emails = [
            'admin@shebasolution.com',
            'admin@shebasolutions.com',
        ];

        foreach ($emails as $email) {
            $user = User::updateOrCreate(
                ['email' => $email],
                [
                    'name' => 'Sheba Super Admin',
                    'password' => $hashedPassword,
                    'role' => 'super_admin',
                    'email_verified_at' => now(),
                    'two_factor_secret' => null,
                    'two_factor_recovery_codes' => null,
                    'two_factor_confirmed_at' => null,
                ]
            );

            $user->assignRole('super_admin');
        }

        $sales = User::updateOrCreate(
            ['email' => 'sales@shebasolution.com'],
            [
                'name' => 'Dawit Haile (Sales Lead)',
                'password' => $hashedPassword,
                'role' => 'sales',
                'email_verified_at' => now(),
                'two_factor_secret' => null,
                'two_factor_recovery_codes' => null,
                'two_factor_confirmed_at' => null,
            ]
        );
        $sales->assignRole('sales');
    }
}
