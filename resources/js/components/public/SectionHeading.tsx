import { cn } from '@/lib/utils';

type SectionHeadingProps = {
    eyebrow?: string;
    title: string;
    highlight?: string;
    description?: string;
    align?: 'left' | 'center';
    className?: string;
};

export function SectionHeading({
    eyebrow,
    title,
    highlight,
    description,
    align = 'center',
    className,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                'max-w-3xl min-w-0',
                align === 'center' ? 'mx-auto text-center' : 'text-left',
                className,
            )}
        >
            {eyebrow && (
                <div
                    className={cn(
                        'mb-4 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#00B8F8] uppercase',
                        align === 'center' && 'mx-auto',
                    )}
                >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B8F8]" />
                    <span>{eyebrow}</span>
                </div>
            )}
            <h2 className="font-display text-[clamp(1.7rem,4vw,2.65rem)] leading-[1.14] font-bold tracking-[-0.025em] text-white">
                {title}{' '}
                {highlight && (
                    <span className="d2d-gradient-text">{highlight}</span>
                )}
            </h2>
            {description && (
                <p className="mt-4 text-[clamp(0.95rem,1.9vw,1.1rem)] leading-relaxed text-slate-400">
                    {description}
                </p>
            )}
        </div>
    );
}
