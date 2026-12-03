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
                        'mb-3.5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#0070F8]/15 bg-[#EAF4FF] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#0070F8]',
                        align === 'center' && 'mx-auto',
                    )}
                >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0070F8]" />
                    <span>{eyebrow}</span>
                </div>
            )}
            <h2 className="text-[clamp(1.65rem,3.8vw,2.5rem)] leading-[1.18] font-bold tracking-tight text-[#111827]">
                {title}{' '}
                {highlight && (
                    <span className="d2d-gradient-text">{highlight}</span>
                )}
            </h2>
            {description && (
                <p className="mt-3.5 text-[clamp(0.95rem,1.8vw,1.075rem)] leading-relaxed text-[#64748B]">
                    {description}
                </p>
            )}
        </div>
    );
}
