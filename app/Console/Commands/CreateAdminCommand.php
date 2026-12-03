<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Repositories\Contracts\AdminUserRepositoryInterface;
use App\Services\AdminAuthService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

class CreateAdminCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'admin:create
        {--name= : Administrator display name}
        {--email= : Administrator email address}
        {--role=admin : Administrator role (admin or super_admin)}
        {--inactive : Create account in inactive status}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create an administrator account in MongoDB using interactive secure input';

    public function handle(
        AdminUserRepositoryInterface $adminUsers,
        AdminAuthService $authService,
    ): int {
        $name = trim((string) ($this->option('name') ?: $this->ask('Administrator name')));
        $email = strtolower(trim((string) ($this->option('email') ?: $this->ask('Administrator email'))));

        if ($name === '') {
            $this->error('Administrator name is required.');

            return self::FAILURE;
        }

        $emailValidator = Validator::make(
            ['email' => $email],
            ['email' => ['required', 'string', 'email:rfc', 'max:180']],
        );

        if ($emailValidator->fails()) {
            $this->error($emailValidator->errors()->first('email'));

            return self::FAILURE;
        }

        if ($adminUsers->findByEmail($email) !== null) {
            $this->error('An administrator with this email address already exists.');

            return self::FAILURE;
        }

        $role = trim((string) ($this->option('role') ?: 'admin'));
        if (! in_array($role, ['admin', 'super_admin'], true)) {
            $this->error('Role must be either "admin" or "super_admin".');

            return self::FAILURE;
        }

        $password = (string) $this->secret('Password (min 12 chars, mixed case, number, symbol)');
        $passwordConfirmation = (string) $this->secret('Confirm password');

        $passwordValidator = Validator::make(
            [
                'password' => $password,
                'password_confirmation' => $passwordConfirmation,
            ],
            [
                'password' => [
                    'required',
                    'string',
                    'confirmed',
                    Password::min(12)->letters()->mixedCase()->numbers()->symbols(),
                ],
            ],
        );

        if ($passwordValidator->fails()) {
            foreach ($passwordValidator->errors()->all() as $error) {
                $this->error($error);
            }

            return self::FAILURE;
        }

        $isActive = $this->option('inactive')
            ? false
            : $this->confirm('Should this administrator account be active immediately?', true);

        $admin = $authService->createAdmin(
            name: $name,
            email: $email,
            password: $password,
            role: $role,
            isActive: $isActive,
        );

        $this->newLine();
        $this->info('Administrator account created.');
        $this->line(sprintf('  ID:     %s', (string) $admin->getAuthIdentifier()));
        $this->line(sprintf('  Name:   %s', $admin->name));
        $this->line(sprintf('  Email:  %s', $admin->email));
        $this->line(sprintf('  Role:   %s', $admin->role));
        $this->line(sprintf('  Status: %s', $admin->is_active ? 'active' : 'inactive'));

        return self::SUCCESS;
    }
}
