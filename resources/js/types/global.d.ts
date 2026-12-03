import type { Auth } from '@/types/auth';
import type { EnquirySuccessFlash } from '@/types/dream2dev';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            flash: {
                status?: string | null;
                error?: string | null;
                enquiry_success?: EnquirySuccessFlash | null;
            };
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
