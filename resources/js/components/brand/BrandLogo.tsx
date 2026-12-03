import { cn } from '@/lib/utils';

export type BrandLogoSize = 'sm' | 'md' | 'lg';

type BrandLogoProps = {
    size?: BrandLogoSize;
    showText?: boolean;
    showTagline?: boolean;
    className?: string;
};

const sizeMap: Record<BrandLogoSize, string> = {
    sm: 'h-9 w-9 rounded-lg',
    md: 'h-11 w-11 rounded-xl',
    lg: 'h-14 w-14 rounded-xl',
};

export function BrandLogo({
    size = 'md',
    showText = true,
    showTagline = false,
    className,
}: BrandLogoProps) {
    return (
        <div className={cn('inline-flex items-center gap-3', className)}>
            <div
                className={cn(
                    'relative shrink-0 overflow-hidden border border-[#00B8F8]/30 bg-[#0D0D1B] shadow-[0_0_20px_-4px_rgba(0,184,248,0.35)]',
                    sizeMap[size],
                )}
            >
                <img
                    src="/images/dream2dev-logo.jpg"
                    alt="Dream2Dev Logo"
                    className="h-full w-full object-cover"
                />
            </div>
            {showText && (
                <div className="flex min-w-0 flex-col leading-none">
                    <span className="truncate text-base font-bold tracking-tight text-white sm:text-lg">
                        Dream<span className="d2d-gradient-text">2Dev</span>
                    </span>
                    {showTagline && (
                        <span className="mt-1 truncate text-[10px] font-medium tracking-wider text-[#00B8F8] uppercase sm:text-[11px]">
                            Learn. Build. Grow.
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}
