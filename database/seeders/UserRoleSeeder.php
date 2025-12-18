<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;

class UserRoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminRole = Role::where('name', 'admin')->first();
        $userRole  = Role::where('name', 'user')->first();

        $admin = User::first();
        if ($admin) {
            $admin->roles()->sync([$adminRole->id]);
        }

        User::where('id', '!=', optional($admin)->id)->each(function ($user) use ($userRole) {
            $user->roles()->sync([$userRole->id]);
    });
    }
}
