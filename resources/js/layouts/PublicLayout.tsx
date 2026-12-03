import { MotionConfig } from 'motion/react';
import type { PropsWithChildren } from 'react';
import { PublicFooter } from '@/components/public/PublicFooter';
import { PublicNavbar } from '@/components/public/PublicNavbar';

export function PublicLayout({ children }: PropsWithChildren) {
    return (
        <MotionConfig reducedMotion="user">
            <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#0D0D1B] text-white">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(0,184,248,0.16),rgba(0,112,248,0.08)_50%,transparent_80%)]"
                />
                <PublicNavbar />
                <main id="main-content" className="relative z-10 flex-1">
                    {children}
                </main>
                <PublicFooter />
            </div>
        </MotionConfig>
    );
}
