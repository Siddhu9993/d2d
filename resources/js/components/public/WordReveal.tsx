import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

type WordRevealProps = {
    text: string;
    highlightWords?: string[];
    className?: string;
    trigger?: 'mount' | 'inView';
};

export function WordReveal({
    text,
    highlightWords = [],
    className,
    trigger = 'inView',
}: WordRevealProps) {
    const words = text.split(' ');
    const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.045,
            },
        },
    };

    const wordVariants = {
        hidden: { opacity: 0.22, y: 6 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.38, ease: 'easeOut' as const },
        },
    };

    const MotionWrapper = motion.span;

    return (
        <MotionWrapper
            variants={containerVariants}
            initial="hidden"
            {...(trigger === 'mount'
                ? { animate: 'visible' }
                : {
                      whileInView: 'visible',
                      viewport: { once: true, amount: 0.35 },
                  })}
            className={cn('inline-flex flex-wrap gap-x-[0.26em]', className)}
        >
            {words.map((word, idx) => {
                const clean = word.replace(/[.,!?]/g, '').toLowerCase();
                const isHighlight = highlightSet.has(clean);

                return (
                    <motion.span
                        key={`${word}-${idx}`}
                        variants={wordVariants}
                        className={cn(isHighlight && 'd2d-gradient-text')}
                    >
                        {word}
                    </motion.span>
                );
            })}
        </MotionWrapper>
    );
}
