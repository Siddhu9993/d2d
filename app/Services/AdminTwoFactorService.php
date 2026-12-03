<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\AdminUser;
use App\Repositories\Contracts\AdminUserRepositoryInterface;
use BaconQrCode\Renderer\Image\SvgImageBackEnd;
use BaconQrCode\Renderer\ImageRenderer;
use BaconQrCode\Renderer\RendererStyle\RendererStyle;
use BaconQrCode\Writer;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Hash;
use PragmaRX\Google2FA\Google2FA;
use Throwable;

class AdminTwoFactorService
{
    private const RECOVERY_CODE_COUNT = 8;

    private const OTP_WINDOW = 1;

    private readonly Google2FA $google2fa;

    public function __construct(
        private readonly AdminUserRepositoryInterface $adminUsers,
        private readonly ActivityLogService $activityLogs,
    ) {
        $this->google2fa = new Google2FA;
    }

    /**
     * Begin or resume pending 2FA enrollment without activating it until OTP confirmation.
     *
     * @return array{secret: string, otpauth_url: string, qr_code_svg: string}
     */
    public function beginEnrollment(AdminUser $admin): array
    {
        if ($admin->hasTwoFactorEnabled()) {
            return [
                'secret' => '',
                'otpauth_url' => '',
                'qr_code_svg' => '',
            ];
        }

        $existingPending = $this->getPendingEnrollmentPayload($admin);
        if ($existingPending !== null) {
            return $existingPending;
        }

        $secret = $this->google2fa->generateSecretKey(32);

        $this->adminUsers->saveTwoFactorState(
            user: $admin,
            secret: Crypt::encryptString($secret),
            recoveryCodes: null,
            confirmedAt: null,
        );

        return $this->buildEnrollmentPayload($admin, $secret);
    }

    /**
     * Return QR/secret payload when an unconfirmed 2FA setup is in progress.
     *
     * @return array{secret: string, otpauth_url: string, qr_code_svg: string}|null
     */
    public function getPendingEnrollmentPayload(AdminUser $admin): ?array
    {
        if (! $admin->hasPendingTwoFactorSetup()) {
            return null;
        }

        $secret = $this->decryptSecret($admin);
        if ($secret === null) {
            return null;
        }

        return $this->buildEnrollmentPayload($admin, $secret);
    }

    public function cancelPendingEnrollment(AdminUser $admin): void
    {
        if (! $admin->hasPendingTwoFactorSetup()) {
            return;
        }

        $this->adminUsers->saveTwoFactorState(
            user: $admin,
            secret: null,
            recoveryCodes: null,
            confirmedAt: null,
        );
    }

    /**
     * Verify the TOTP code and activate 2FA with freshly hashed single-use recovery codes.
     *
     * @return list<string>|null
     */
    public function confirmEnrollment(AdminUser $admin, string $code, ?string $ipAddress = null): ?array
    {
        $secret = $this->decryptSecret($admin);

        if ($secret === null || ! $this->verifySecretCode($secret, $code)) {
            $this->activityLogs->record(
                action: 'admin.2fa.confirm_failed',
                description: 'Failed to confirm TOTP two-factor enrollment due to invalid verification code.',
                subjectType: AdminUser::class,
                subjectId: (string) $admin->getAuthIdentifier(),
                adminUserId: (string) $admin->getAuthIdentifier(),
                adminEmail: $admin->email,
                ipAddress: $ipAddress,
            );

            return null;
        }

        $plainCodes = $this->generatePlainRecoveryCodes();

        $this->adminUsers->saveTwoFactorState(
            user: $admin,
            secret: Crypt::encryptString($secret),
            recoveryCodes: $this->encryptHashedRecoveryCodes($plainCodes),
            confirmedAt: CarbonImmutable::now(),
        );

        $this->activityLogs->record(
            action: 'admin.2fa.enabled',
            description: 'Enabled authenticator-app TOTP two-factor authentication.',
            subjectType: AdminUser::class,
            subjectId: (string) $admin->getAuthIdentifier(),
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $plainCodes;
    }

    /**
     * Verify either a 6-digit TOTP OTP or a single-use recovery code during login challenge.
     *
     * @return 'otp'|'recovery_code'|false
     */
    public function verifyChallenge(
        AdminUser $admin,
        ?string $code,
        ?string $recoveryCode,
        ?string $ipAddress = null,
    ): string|false {
        if (! $admin->hasTwoFactorEnabled()) {
            return false;
        }

        $trimmedCode = trim((string) $code);
        if ($trimmedCode !== '' && $this->verifyOtp($admin, $trimmedCode)) {
            return 'otp';
        }

        $trimmedRecovery = trim((string) $recoveryCode);
        if ($trimmedRecovery !== '' && $this->consumeRecoveryCode($admin, $trimmedRecovery)) {
            return 'recovery_code';
        }

        $this->activityLogs->record(
            action: 'admin.2fa.challenge_failed',
            description: 'Two-factor login challenge verification failed.',
            subjectType: AdminUser::class,
            subjectId: (string) $admin->getAuthIdentifier(),
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return false;
    }

    public function verifyOtp(AdminUser $admin, string $code): bool
    {
        $secret = $this->decryptSecret($admin);
        if ($secret === null) {
            return false;
        }

        return $this->verifySecretCode($secret, $code);
    }

    public function consumeRecoveryCode(AdminUser $admin, string $recoveryCode): bool
    {
        $hashes = $this->decryptRecoveryHashes($admin);
        if ($hashes === []) {
            return false;
        }

        $normalized = $this->normalizeRecoveryCode($recoveryCode);
        if ($normalized === '') {
            return false;
        }

        foreach ($hashes as $index => $hash) {
            if (Hash::check($normalized, $hash)) {
                unset($hashes[$index]);
                $remainingHashes = array_values($hashes);

                $this->adminUsers->saveTwoFactorState(
                    user: $admin,
                    secret: $admin->two_factor_secret,
                    recoveryCodes: $remainingHashes === []
                        ? null
                        : Crypt::encryptString((string) json_encode($remainingHashes, JSON_THROW_ON_ERROR)),
                    confirmedAt: $admin->two_factor_confirmed_at,
                );

                return true;
            }
        }

        return false;
    }

    /**
     * @return list<string>
     */
    public function regenerateRecoveryCodes(AdminUser $admin, ?string $ipAddress = null): array
    {
        $plainCodes = $this->generatePlainRecoveryCodes();

        $this->adminUsers->saveTwoFactorState(
            user: $admin,
            secret: $admin->two_factor_secret,
            recoveryCodes: $this->encryptHashedRecoveryCodes($plainCodes),
            confirmedAt: $admin->two_factor_confirmed_at,
        );

        $this->activityLogs->record(
            action: 'admin.2fa.recovery_codes_regenerated',
            description: 'Regenerated single-use two-factor recovery codes.',
            subjectType: AdminUser::class,
            subjectId: (string) $admin->getAuthIdentifier(),
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $plainCodes;
    }

    public function disable(AdminUser $admin, string $code, ?string $ipAddress = null): bool
    {
        if (! $admin->hasTwoFactorEnabled()) {
            return false;
        }

        $trimmedCode = trim($code);
        $verified = $this->verifyOtp($admin, $trimmedCode)
            || $this->consumeRecoveryCode($admin, $trimmedCode);

        if (! $verified) {
            $this->activityLogs->record(
                action: 'admin.2fa.disable_failed',
                description: 'Blocked attempt to disable two-factor authentication due to invalid verification code.',
                subjectType: AdminUser::class,
                subjectId: (string) $admin->getAuthIdentifier(),
                adminUserId: (string) $admin->getAuthIdentifier(),
                adminEmail: $admin->email,
                ipAddress: $ipAddress,
            );

            return false;
        }

        $this->adminUsers->saveTwoFactorState(
            user: $admin,
            secret: null,
            recoveryCodes: null,
            confirmedAt: null,
        );

        $this->activityLogs->record(
            action: 'admin.2fa.disabled',
            description: 'Disabled authenticator-app TOTP two-factor authentication.',
            subjectType: AdminUser::class,
            subjectId: (string) $admin->getAuthIdentifier(),
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return true;
    }

    public function remainingRecoveryCodesCount(AdminUser $admin): int
    {
        return count($this->decryptRecoveryHashes($admin));
    }

    /**
     * @return array{secret: string, otpauth_url: string, qr_code_svg: string}
     */
    private function buildEnrollmentPayload(AdminUser $admin, string $secret): array
    {
        $issuer = (string) config('app.name', 'Dream2Dev');
        $otpauthUrl = $this->google2fa->getQRCodeUrl($issuer, $admin->email, $secret);

        $renderer = new ImageRenderer(
            new RendererStyle(220, 1),
            new SvgImageBackEnd,
        );
        $writer = new Writer($renderer);
        $qrSvg = $writer->writeString($otpauthUrl);

        return [
            'secret' => $secret,
            'otpauth_url' => $otpauthUrl,
            'qr_code_svg' => $qrSvg,
        ];
    }

    private function verifySecretCode(string $secret, string $code): bool
    {
        $cleanCode = preg_replace('/\s+/', '', trim($code)) ?? '';
        if ($cleanCode === '') {
            return false;
        }

        $result = $this->google2fa->verifyKey($secret, $cleanCode, self::OTP_WINDOW);

        return $result !== false;
    }

    private function decryptSecret(AdminUser $admin): ?string
    {
        if (! is_string($admin->two_factor_secret) || $admin->two_factor_secret === '') {
            return null;
        }

        try {
            $decrypted = Crypt::decryptString($admin->two_factor_secret);

            return $decrypted !== '' ? $decrypted : null;
        } catch (Throwable) {
            return null;
        }
    }

    /**
     * @return list<string>
     */
    private function generatePlainRecoveryCodes(): array
    {
        $codes = [];

        for ($i = 0; $i < self::RECOVERY_CODE_COUNT; $i++) {
            $left = strtoupper(bin2hex(random_bytes(2)));
            $right = strtoupper(bin2hex(random_bytes(2)));
            $codes[] = $left.'-'.$right;
        }

        return $codes;
    }

    /**
     * @param  list<string>  $plainCodes
     */
    private function encryptHashedRecoveryCodes(array $plainCodes): string
    {
        $hashes = array_map(
            fn (string $code): string => Hash::make($this->normalizeRecoveryCode($code)),
            $plainCodes,
        );

        return Crypt::encryptString((string) json_encode($hashes, JSON_THROW_ON_ERROR));
    }

    /**
     * @return list<string>
     */
    private function decryptRecoveryHashes(AdminUser $admin): array
    {
        if (! is_string($admin->two_factor_recovery_codes) || $admin->two_factor_recovery_codes === '') {
            return [];
        }

        try {
            $decoded = json_decode(Crypt::decryptString($admin->two_factor_recovery_codes), true, 512, JSON_THROW_ON_ERROR);

            if (! is_array($decoded)) {
                return [];
            }

            return array_values(array_filter($decoded, static fn (mixed $item): bool => is_string($item) && $item !== ''));
        } catch (Throwable) {
            return [];
        }
    }

    private function normalizeRecoveryCode(string $code): string
    {
        return strtoupper((string) preg_replace('/[^A-Za-z0-9]/', '', $code));
    }
}
