import { MotionConfig } from 'motion/react';
import type { PropsWithChildren } from 'react';
import { PublicFooter } from '@/components/public/PublicFooter';
import { PublicNavbar } from '@/components/public/PublicNavbar';

export function PublicLayout({ children }: PropsWithChildren) {
    return (
        <MotionConfig reducedMotion="user">
            <div className="d2d-light-scope relative flex min-h-screen flex-col overflow-x-clip bg-[#F5F7FC] text-[#111827] selection:bg-[#0070F8]/15 selection:text-[#111827]">
                <PublicNavbar />
                <main id="main-content" className="relative z-10 flex-1">
                    {children}
                </main>
                <PublicFooter />
            </div>
        </MotionConfig>
    );
}
