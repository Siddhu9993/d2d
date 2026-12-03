import { MotionConfig } from 'motion/react';
import type { PropsWithChildren } from 'react';
import { PublicFooter } from '@/components/public/PublicFooter';
import { PublicNavbar } from '@/components/public/PublicNavbar';

export function PublicLayout({ children }: PropsWithChildren) {
    return (
        <MotionConfig reducedMotion="user">
            <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#050609] text-white selection:bg-[#00B8F8]/30 selection:text-white">
                <PublicNavbar />
                <main id="main-content" className="relative z-10 flex-1">
                    {children}
                </main>
                <PublicFooter />
            </div>
        </MotionConfig>
    );
}
