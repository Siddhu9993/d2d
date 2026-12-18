import { usePage } from '@inertiajs/react';
import { MessageCircle } from 'lucide-react';
import type { SharedBrand } from '@/types';

type WhatsAppFloatingButtonProps = {
    courseTitle?: string | null;
};

export function buildWhatsAppUrl(
    rawNumber: string | null | undefined,
    courseTitle?: string | null,
): string | null {
    if (!rawNumber) {
        return null;
    }

    const digits = rawNumber.replace(/\D/g, '');
    if (digits.length < 10) {
        return null;
    }

    const text = courseTitle
        ? `Hello Dream2Dev, I am interested in your ${courseTitle} course. Please share the course details.`
        : 'Hello Dream2Dev, I would like to enquire about your programming courses.';

    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function WhatsAppFloatingButton({
    courseTitle = null,
}: WhatsAppFloatingButtonProps) {
    const page = usePage<{ brand?: SharedBrand }>();
    const whatsappUrl = buildWhatsAppUrl(
        page.props.brand?.whatsapp_number,
        courseTitle,
    );

    if (!whatsappUrl) {
        return null;
    }

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Dream2Dev"
            className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(16,185,129,0.35)] transition-all hover:scale-105 hover:bg-emerald-500 sm:right-6 sm:bottom-6 sm:text-sm"
        >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">WhatsApp Enquiry</span>
        </a>
    );
}
