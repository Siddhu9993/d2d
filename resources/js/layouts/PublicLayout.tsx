import { MotionConfig } from 'motion/react';
import type { PropsWithChildren } from 'react';
import { PublicFooter } from '@/components/public/PublicFooter';
import { PublicNavbar } from '@/components/public/PublicNavbar';
import { WhatsAppFloatingButton } from '@/components/public/WhatsAppFloatingButton';

type PublicLayoutProps = PropsWithChildren<{
    whatsappCourseTitle?: string | null;
}>;

export function PublicLayout({
    children,
    whatsappCourseTitle = null,
}: PublicLayoutProps) {
    return (
        <MotionConfig reducedMotion="user">
            <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#050609] text-white selection:bg-[#00B8F8]/30 selection:text-white">
                <PublicNavbar />
                <main id="main-content" className="relative z-10 flex-1">
                    {children}
                </main>
                <PublicFooter />
                <WhatsAppFloatingButton courseTitle={whatsappCourseTitle} />
            </div>
        </MotionConfig>
    );
}
