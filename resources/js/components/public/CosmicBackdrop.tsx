import { motion } from 'motion/react';

const STARS = [
    { top: '8%', left: '12%', size: 2, delay: 0 },
    { top: '14%', left: '78%', size: 1.5, delay: 0.8 },
    { top: '22%', left: '34%', size: 2, delay: 1.5 },
    { top: '28%', left: '88%', size: 1.5, delay: 0.4 },
    { top: '36%', left: '6%', size: 1.5, delay: 2.1 },
    { top: '44%', left: '64%', size: 2, delay: 1.1 },
    { top: '54%', left: '20%', size: 1.5, delay: 0.6 },
    { top: '62%', left: '92%', size: 2, delay: 1.8 },
    { top: '70%', left: '48%', size: 1.5, delay: 0.3 },
    { top: '78%', left: '15%', size: 2, delay: 1.3 },
    { top: '84%', left: '76%', size: 1.5, delay: 2.4 },
    { top: '90%', left: '38%', size: 2, delay: 0.9 },
] as const;

export function StarfieldLayer() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            {STARS.map((star, idx) => (
                <motion.span
                    key={idx}
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: [0.2, 0.85, 0.2] }}
                    transition={{
                        duration: 3.8,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: star.delay,
                        ease: 'easeInOut',
                    }}
                    style={{
                        top: star.top,
                        left: star.left,
                        width: star.size,
                        height: star.size,
                    }}
                    className="absolute rounded-full bg-white"
                />
            ))}
        </div>
    );
}
