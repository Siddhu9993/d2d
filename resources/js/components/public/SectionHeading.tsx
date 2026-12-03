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
                        'mb-4 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#00B8F8]/30 bg-[#151729] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#00B8F8] uppercase sm:text-xs',
                        align === 'center' && 'mx-auto',
                    )}
                >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B8F8]" />
                    <span>{eyebrow}</span>
                </div>
            )}
            <h2 className="text-[clamp(1.6rem,4.5vw,2.5rem)] leading-[1.18] font-bold tracking-tight text-white">
                {title}{' '}
                {highlight && (
                    <span className="d2d-gradient-text">{highlight}</span>
                )}
            </h2>
            {description && (
                <p className="mt-4 text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed text-slate-300">
                    {description}
                </p>
            )}
        </div>
    );
}
