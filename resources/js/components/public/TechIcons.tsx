import { cn } from '@/lib/utils';

export type TechKey =
    | 'java'
    | 'cpp'
    | 'dsa'
    | 'flutter'
    | 'dart'
    | 'python'
    | 'react'
    | 'javascript'
    | 'php'
    | 'laravel'
    | 'sql'
    | 'git'
    | 'linux'
    | 'ai'
    | 'analytics'
    | 'datascience'
    | 'systemdesign';

type IconProps = {
    className?: string;
};

export function JavaIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#EA2D2E"
                d="M8.85 17.56s-.88.51.63.68c1.82.21 2.75.18 4.76-.2 0 0 .53.33 1.26.62-4.49 1.92-10.17-.11-6.65-1.1zm-.55-2.52s-.99.73.52.89c1.95.2 3.49.22 6.16-.3 0 0 .37.37.95.58-5.43 1.59-11.49.13-7.63-1.17z"
            />
            <path
                fill="#007396"
                d="M13.24 10.75c1.11 1.28-.29 2.43-.29 2.43s2.83-1.46 1.53-3.29c-1.21-1.7-2.14-2.55 2.89-5.46 0 0-7.9 1.97-4.13 6.32z"
            />
            <path
                fill="#EA2D2E"
                d="M18.92 19.37s.65.54-.72.95c-2.6.79-10.83 1.03-13.11.03-.82-.36.72-.86 1.2-.96.51-.11.8-.09.8-.09-.92-.65-5.94 1.27-2.55 1.82 9.24 1.5 16.84-.67 14.38-1.75zM9.27 12.44s-4.2.99-1.49 1.36c1.15.15 3.44.12 5.57-.06 1.74-.15 3.49-.46 3.49-.46s-.61.26-1.06.56c-4.27 1.12-12.52.6-10.14-.55 2.01-.97 3.63-.85 3.63-.85zm7.55 4.19c4.34-2.25 2.33-4.42.93-4.13-.34.07-.5.13-.5.13s.13-.2.37-.29c2.79-.98 4.94 2.9-.9 4.43 0 0 .07-.06.1-.14z"
            />
            <path
                fill="#007396"
                d="M14.66 2s2.4 2.41-2.28 6.11c-3.75 2.97-.86 4.66 0 6.59-2.2-1.98-3.81-3.73-2.73-5.36 1.59-2.39 5.99-3.55 5.01-7.34z"
            />
            <path
                fill="#EA2D2E"
                d="M9.69 21.85c4.17.27 10.57-.15 10.72-2.12 0 0-.29.75-3.44 1.34-3.56.67-7.95.59-10.55.16 0 0 .53.44 3.27.62z"
            />
        </svg>
    );
}

export function CppIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#00599C"
                d="M21.4 6.6 12.7 1.6a1.4 1.4 0 0 0-1.4 0L2.6 6.6a1.4 1.4 0 0 0-.7 1.2v8.4c0 .5.3 1 .7 1.2l8.7 5c.4.2.9.2 1.4 0l8.7-5c.4-.2.7-.7.7-1.2V7.8c0-.5-.3-1-.7-1.2Z"
            />
            <path
                fill="#004482"
                d="M12 12.2 2.3 17.6c.1.1.2.2.3.3l8.7 5c.4.2.9.2 1.4 0l8.7-5c.1-.1.2-.2.3-.3L12 12.2Z"
            />
            <path
                fill="#659AD2"
                d="M21.7 6.8 12 12.2l9.7 5.4c.2-.2.4-.6.4-1V7.8c0-.4-.2-.8-.4-1Z"
            />
            <path
                fill="#FFFFFF"
                d="M12 16.5a4.5 4.5 0 1 1 3.9-6.7l-2 1.1a2.2 2.2 0 1 0 0 2.2l2 1.1A4.5 4.5 0 0 1 12 16.5Zm4.8-5.1h.9v.9h.9v.8h-.9v.9h-.9v-.9h-.9v-.8h.9v-.9Zm3.2 0h.9v.9h.9v.8h-.9v.9H20v-.9h-.9v-.8h.9v-.9Z"
            />
        </svg>
    );
}

export function FlutterIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path fill="#47C5FB" d="M14.3 2 4.3 12l3.1 3.1L20.5 2h-6.2Z" />
            <path
                fill="#47C5FB"
                d="M14.2 11.2 8.9 16.5l3.1 3.1 3.1-3.1 5.4-5.3h-6.3Z"
            />
            <path fill="#00569E" d="m12 19.6 2.3 2.4h6.2l-5.4-5.5L12 19.6Z" />
            <path
                fill="#00B5F8"
                d="m8.9 16.5 3.1-3.1 3.1 3.1-3.1 3.1-3.1-3.1Z"
            />
        </svg>
    );
}

export function DartIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#01579B"
                d="M5.6 5.6 15.8 3l5.2 5.2v9.6l-3.6 3.2H7.6L3 16.4V8.2l2.6-2.6Z"
            />
            <path
                fill="#40C4FF"
                d="M5.6 5.6 18 5.6 21 8.6V17l-4.2 4H8.2L5.6 18.4V5.6Z"
            />
            <path
                fill="#29B6F6"
                d="M5.6 5.6 16.2 16.2l-8 4.8L3 16.4V8.2l2.6-2.6Z"
            />
            <path fill="#0288D1" d="M18 5.6 5.6 5.6 16.2 16.2H21V8.6L18 5.6Z" />
        </svg>
    );
}

export function PythonIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#3776AB"
                d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S3 5.9 3 9.9c0 4 3.1 3.9 3.1 3.9h1.8v-1.9s-.1-3 3-3h4.9s2.8 0 2.8-2.7V4.6S19 2 11.9 2Zm-1.8 1.5a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            />
            <path
                fill="#FFD343"
                d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s3.5.4 3.5-3.6c0-4-3.1-3.9-3.1-3.9h-1.8v1.9s.1 3-3 3H8.2s-2.8 0-2.8 2.7v1.6S5 22 12.1 22Zm1.8-1.5a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
            />
        </svg>
    );
}

export function ReactIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <circle cx="12" cy="12" r="2.1" fill="#00D8FF" />
            <g fill="none" stroke="#00D8FF" strokeWidth="1.2">
                <ellipse cx="12" cy="12" rx="10" ry="3.8" />
                <ellipse
                    cx="12"
                    cy="12"
                    rx="10"
                    ry="3.8"
                    transform="rotate(60 12 12)"
                />
                <ellipse
                    cx="12"
                    cy="12"
                    rx="10"
                    ry="3.8"
                    transform="rotate(120 12 12)"
                />
            </g>
        </svg>
    );
}

export function JavaScriptIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
            <path
                fill="#111827"
                d="M12.6 17.1c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.6l-1.5.9c-.3-.6-.7-.8-1.2-.8-.5 0-.9.3-.9.8 0 .6.4.8 1.2 1.1l.5.2c1.6.7 2.6 1.4 2.6 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-2l1.6-.9Zm-6.3.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.4h1.9v6.4c0 1.9-1.1 2.8-2.8 2.8-1.5 0-2.4-.8-2.8-1.7l1.5-.8Z"
            />
        </svg>
    );
}

export function PhpIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="#777BB4" />
            <path
                fill="#FFFFFF"
                d="M5.6 14.3h1.3l.4-2h1c1.1 0 1.9-.6 2.1-1.7.2-1-.3-1.6-1.4-1.6H6.6l-1 5.3Zm2-3 .2-1.1h.7c.5 0 .7.2.6.6-.1.4-.4.6-.9.6h-.6Zm2.8 3h1.3l.5-2.6h.8c.4 0 .5.2.4.6l-.4 2h1.3l.4-2.3c.2-.9-.2-1.4-1.1-1.4h-1l.3-1.7H11.6l-1.2 5.4Zm4.6 0h1.3l.4-2h1c1.1 0 1.9-.6 2.1-1.7.2-1-.3-1.6-1.4-1.6H16l-1 5.3Zm2-3 .2-1.1h.7c.5 0 .7.2.6.6-.1.4-.4.6-.9.6h-.6Z"
            />
        </svg>
    );
}

export function LaravelIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#FF2D20"
                d="m21.4 7.7-3.8-2.2a.7.7 0 0 0-.7 0l-3.8 2.2a.7.7 0 0 0-.3.6v4.6l-3.2 1.9V6.6a.7.7 0 0 0-.3-.6L5.5 3.8a.7.7 0 0 0-.7 0L1 6a.7.7 0 0 0-.3.6v9.2c0 .2.1.5.3.6l7.6 4.4c.2.1.5.1.7 0l4.1-2.4 3.9 2.2c.2.1.5.1.7 0l3.8-2.2c.2-.1.3-.4.3-.6V8.3a.7.7 0 0 0-.3-.6ZM5.1 5.1l2.4 1.4-2.4 1.4-2.4-1.4 2.4-1.4Zm3.1 14-6.1-3.5V7.9l2.4 1.4v4.6c0 .2.1.5.3.6l3.4 2v2.6Zm.7-3.8-2.4-1.4V9.3l2.4-1.4v7.4Zm8.3-8.5 2.4 1.4-2.4 1.4-2.4-1.4 2.4-1.4Zm-3.1 2.6 2.4 1.4v4.6l-2.4-1.4V9.4Zm6.2 8.2-2.7 1.6-2.7-1.6 2.7-1.6 2.7 1.6Zm-6.6-1.2-3.4 2-2.4-1.4 3.4-2 2.4 1.4Zm7 0-.4.2-2.4-1.4V10.6l2.8-1.6v7.4Z"
            />
        </svg>
    );
}

export function SqlIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#0070F8" />
            <path
                fill="#00B8F8"
                d="M4.5 5.5v4.3c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3Z"
            />
            <path
                fill="#0070F8"
                d="M4.5 10.6v4.3c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-4.3c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3Z"
            />
            <path
                fill="#0369A1"
                d="M4.5 15.6v3.1c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-3.1c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3Z"
            />
        </svg>
    );
}

export function GitIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#F05032"
                d="M21.6 11.1 12.9 2.4a1.3 1.3 0 0 0-1.8 0L9.3 4.2l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2.1-2.1v5.5a1.5 1.5 0 1 1-1.2 0V9.3a1.5 1.5 0 0 1-.8-2L8.4 5l-6 6a1.3 1.3 0 0 0 0 1.8l8.7 8.7a1.3 1.3 0 0 0 1.8 0l8.7-8.7a1.3 1.3 0 0 0 0-1.7Z"
            />
        </svg>
    );
}

export function LinuxIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#111827"
                d="M12 2.2c-2.3 0-3.8 1.9-3.8 4.4 0 1.3.4 2.5.4 3.2 0 .9-2.7 3.1-2.7 6 0 1.6.9 2.9 2.2 3.4-.3.4-.3.9.2 1.2.9.5 2.4.6 3.7.6s2.8-.1 3.7-.6c.5-.3.5-.8.2-1.2 1.3-.5 2.2-1.8 2.2-3.4 0-2.9-2.7-5.1-2.7-6 0-.7.4-1.9.4-3.2 0-2.5-1.5-4.4-3.8-4.4Z"
            />
            <ellipse cx="12" cy="14.9" rx="3.4" ry="4.1" fill="#FFFFFF" />
            <circle cx="10.6" cy="5.7" r=".8" fill="#FFFFFF" />
            <circle cx="13.4" cy="5.7" r=".8" fill="#FFFFFF" />
            <path
                fill="#F59E0B"
                d="M10.4 7.3c.6.6 2.6.6 3.2 0 .3-.3-.6-1-1.6-1s-1.9.7-1.6 1Z"
            />
            <path
                fill="#F59E0B"
                d="M7.3 19.8c-.9.3-1.4 1.1-.8 1.6.7.6 2.3.5 3.1.1.4-.2.4-.9-.2-1.3-.6-.4-1.5-.6-2.1-.4Zm9.4 0c.9.3 1.4 1.1.8 1.6-.7.6-2.3.5-3.1.1-.4-.2-.4-.9.2-1.3.6-.4 1.5-.6 2.1-.4Z"
            />
        </svg>
    );
}

export function AiIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <rect
                x="5"
                y="5"
                width="14"
                height="14"
                rx="3.5"
                fill="#EAF4FF"
                stroke="#0070F8"
                strokeWidth="1.6"
            />
            <circle cx="12" cy="12" r="2.6" fill="#0070F8" />
            <path
                stroke="#00B8F8"
                strokeWidth="1.6"
                strokeLinecap="round"
                d="M9 2.5v2.5m6-2.5v2.5M9 19v2.5m6-2.5v2.5M2.5 9H5m-2.5 6H5m14-6h2.5M19 15h2.5"
            />
        </svg>
    );
}

export function DsaIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                stroke="#0070F8"
                strokeWidth="1.8"
                strokeLinecap="round"
                d="M12 6.5 6.8 12.2M12 6.5l5.2 5.7M6.8 14.5 4.5 18M6.8 14.5l2.5 3.5M17.2 14.5 14.8 18M17.2 14.5l2.3 3.5"
            />
            <circle cx="12" cy="5.2" r="2.2" fill="#0070F8" />
            <circle cx="6.8" cy="12.5" r="2" fill="#00B8F8" />
            <circle cx="17.2" cy="12.5" r="2" fill="#00B8F8" />
            <circle cx="4.5" cy="18.8" r="1.7" fill="#0070F8" />
            <circle cx="9.3" cy="18.8" r="1.7" fill="#0070F8" />
            <circle cx="14.7" cy="18.8" r="1.7" fill="#0070F8" />
            <circle cx="19.5" cy="18.8" r="1.7" fill="#0070F8" />
        </svg>
    );
}

export function AnalyticsIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#00B8F8" />
            <rect
                x="10.2"
                y="9"
                width="3.5"
                height="11"
                rx="1"
                fill="#0070F8"
            />
            <rect
                x="16.5"
                y="4.5"
                width="3.5"
                height="15.5"
                rx="1"
                fill="#0D0D1B"
            />
        </svg>
    );
}

export function SystemDesignIcon({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <rect
                x="3"
                y="3.5"
                width="7.5"
                height="6"
                rx="1.5"
                fill="#EAF4FF"
                stroke="#0070F8"
                strokeWidth="1.6"
            />
            <rect
                x="13.5"
                y="3.5"
                width="7.5"
                height="6"
                rx="1.5"
                fill="#EAF4FF"
                stroke="#00B8F8"
                strokeWidth="1.6"
            />
            <rect
                x="8.2"
                y="14.5"
                width="7.6"
                height="6"
                rx="1.5"
                fill="#0070F8"
            />
            <path
                stroke="#64748B"
                strokeWidth="1.5"
                strokeLinecap="round"
                d="M6.8 9.5v2.2h10.4V9.5M12 11.7v2.8"
            />
        </svg>
    );
}

const ICON_MAP: Record<TechKey, (props: IconProps) => React.JSX.Element> = {
    java: JavaIcon,
    cpp: CppIcon,
    dsa: DsaIcon,
    flutter: FlutterIcon,
    dart: DartIcon,
    python: PythonIcon,
    react: ReactIcon,
    javascript: JavaScriptIcon,
    php: PhpIcon,
    laravel: LaravelIcon,
    sql: SqlIcon,
    git: GitIcon,
    linux: LinuxIcon,
    ai: AiIcon,
    analytics: AnalyticsIcon,
    datascience: PythonIcon,
    systemdesign: SystemDesignIcon,
};

export function TechGlyph({
    tech,
    className = 'h-6 w-6',
}: {
    tech: TechKey;
    className?: string;
}) {
    const Component = ICON_MAP[tech];

    return <Component className={className} />;
}

export function getTechKeyForCourse(
    slugOrTitle: string,
    category?: string,
): TechKey {
    const haystack = `${slugOrTitle} ${category ?? ''}`.toLowerCase();

    if (haystack.includes('java') && !haystack.includes('javascript')) {
        return 'java';
    }
    if (
        haystack.includes('c++') ||
        haystack.includes('cpp') ||
        haystack.includes('c-and-c')
    ) {
        return 'cpp';
    }
    if (haystack.includes('flutter')) {
        return 'flutter';
    }
    if (haystack.includes('dart')) {
        return 'dart';
    }
    if (
        haystack.includes('data-structure') ||
        haystack.includes('dsa') ||
        haystack.includes('algorithm')
    ) {
        return 'dsa';
    }
    if (haystack.includes('sql') || haystack.includes('database')) {
        return 'sql';
    }
    if (haystack.includes('analytics')) {
        return 'analytics';
    }
    if (
        haystack.includes('data-science') ||
        haystack.includes('data science')
    ) {
        return 'python';
    }
    if (haystack.includes('artificial') || haystack.includes('ai')) {
        return 'ai';
    }
    if (
        haystack.includes('system-design') ||
        haystack.includes('system design')
    ) {
        return 'systemdesign';
    }
    if (haystack.includes('react')) {
        return 'react';
    }
    if (haystack.includes('laravel')) {
        return 'laravel';
    }
    if (haystack.includes('php')) {
        return 'php';
    }
    if (haystack.includes('python')) {
        return 'python';
    }

    return 'systemdesign';
}

type TechIconTileProps = {
    tech: TechKey;
    label: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    showLabel?: boolean;
};

const tileSizes = {
    sm: 'h-11 w-11 rounded-xl',
    md: 'h-13 w-13 rounded-2xl',
    lg: 'h-15 w-15 rounded-2xl',
};

const glyphSizes = {
    sm: 'h-5 w-5',
    md: 'h-6 w-6',
    lg: 'h-7 w-7',
};

export function TechIconTile({
    tech,
    label,
    size = 'md',
    className,
    showLabel = false,
}: TechIconTileProps) {
    if (showLabel) {
        return (
            <div
                className={cn(
                    'inline-flex items-center gap-2.5 rounded-2xl border border-[#E5EAF2] bg-white px-3.5 py-2.5 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.12)]',
                    className,
                )}
            >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FC]">
                    <TechGlyph tech={tech} className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold whitespace-nowrap text-[#111827]">
                    {label}
                </span>
            </div>
        );
    }

    return (
        <div
            title={label}
            aria-label={label}
            className={cn(
                'inline-flex items-center justify-center border border-[#E5EAF2] bg-white shadow-[0_10px_28px_-8px_rgba(15,23,42,0.14)]',
                tileSizes[size],
                className,
            )}
        >
            <TechGlyph tech={tech} className={glyphSizes[size]} />
        </div>
    );
}
