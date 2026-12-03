export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type AdminUserData = {
    id: string;
    name: string;
    email: string;
    role: string;
    two_factor_enabled: boolean;
    last_login_at: string | null;
};

export type AdminTwoFactorPendingSetup = {
    secret: string;
    otpauth_url: string;
    qr_code_svg: string;
};

export type AdminActivityLogItem = {
    id: string;
    action: string;
    description: string;
    admin_email: string | null;
    ip_address: string | null;
    created_at: string | null;
};

export type Auth = {
    user: User | null;
    admin: AdminUserData | null;
};

export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
