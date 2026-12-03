import {
    motion,
    useScroll,
    useTransform,
    type MotionValue,
} from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

type ScrollWordProps = {
    word: string;
    progress: MotionValue<number>;
    range: [number, number];
    isHighlight: boolean;
};

function ScrollWord({ word, progress, range, isHighlight }: ScrollWordProps) {
    const opacity = useTransform(progress, range, [0.2, 1]);

    return (
        <motion.span
            style={{ opacity }}
            className={cn(isHighlight && 'd2d-gradient-text')}
        >
            {word}
        </motion.span>
    );
}

type ScrollWordRevealProps = {
    text: string;
    highlightWords?: string[];
    className?: string;
    mode?: 'scroll' | 'mount';
};

export function ScrollWordReveal({
    text,
    highlightWords = [],
    className,
    mode = 'scroll',
}: ScrollWordRevealProps) {
    const containerRef = useRef<HTMLSpanElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start 0.88', 'center 0.42'],
    });

    const words = text.split(' ');
    const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

    if (mode === 'mount') {
        return (
            <motion.span
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.06 } },
                }}
                className={cn(
                    'inline-flex flex-wrap gap-x-[0.26em]',
                    className,
                )}
            >
                {words.map((word, idx) => {
                    const clean = word.replace(/[.,!?]/g, '').toLowerCase();
                    const isHighlight = highlightSet.has(clean);

                    return (
                        <motion.span
                            key={`${word}-${idx}`}
                            variants={{
                                hidden: { opacity: 0.2, y: 10 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        duration: 0.45,
                                        ease: 'easeOut',
                                    },
                                },
                            }}
                            className={cn(isHighlight && 'd2d-gradient-text')}
                        >
                            {word}
                        </motion.span>
                    );
                })}
            </motion.span>
        );
    }

    return (
        <span
            ref={containerRef}
            className={cn('inline-flex flex-wrap gap-x-[0.26em]', className)}
        >
            {words.map((word, idx) => {
                const start = idx / words.length;
                const end = start + 1 / words.length;
                const clean = word.replace(/[.,!?]/g, '').toLowerCase();
                const isHighlight = highlightSet.has(clean);

                return (
                    <ScrollWord
                        key={`${word}-${idx}`}
                        word={word}
                        progress={scrollYProgress}
                        range={[start, end]}
                        isHighlight={isHighlight}
                    />
                );
            })}
        </span>
    );
}
