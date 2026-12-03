import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Button } from '@/components/ui/button';

type ErrorPageProps = {
    status: number;
};

const errorCopy: Record<number, { title: string; description: string }> = {
    403: {
        title: 'Access Forbidden',
        description:
            'You do not have permission to access this resource. Please verify your account status or sign in with an authorized administrator account.',
    },
    404: {
        title: 'Page Not Found',
        description:
            'The page or course you are looking for could not be found or may have been moved.',
    },
    419: {
        title: 'Session Expired',
        description:
            'Your session has expired for security reasons. Please refresh the page and try submitting again.',
    },
    429: {
        title: 'Too Many Requests',
        description:
            'You have made too many requests in a short period. Please wait a moment before trying again.',
    },
    500: {
        title: 'Server Error',
        description:
            'Something went wrong on our end while processing your request. Please try again shortly.',
    },
    503: {
        title: 'Service Unavailable',
        description:
            'Dream2Dev is temporarily undergoing maintenance. Please check back in a few moments.',
    },
};

export default function ErrorPage({ status }: ErrorPageProps) {
    const copy = errorCopy[status] ?? {
        title: 'Unexpected Error',
        description:
            'An unexpected error occurred while processing your request.',
    };

    return (
        <>
            <Head title={`${status} — ${copy.title}`} />
            <div className="d2d-light-scope flex min-h-screen flex-col items-center justify-center bg-[#F5F7FC] px-4 py-12 text-center text-[#111827]">
                <BrandLogo
                    size="md"
                    theme="light"
                    showText
                    showTagline
                    className="mb-8"
                />

                <div className="w-full max-w-md rounded-2xl border border-[#E5EAF2] bg-white p-8 shadow-sm">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0070F8]/20 bg-[#EAF4FF] text-[#0070F8]">
                        <ShieldAlert className="h-6 w-6" />
                    </div>
                    <p className="font-mono text-sm font-semibold text-[#0070F8]">
                        HTTP {status}
                    </p>
                    <h1 className="mt-2 text-2xl font-bold text-[#111827]">
                        {copy.title}
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                        {copy.description}
                    </p>
                    <div className="mt-6 flex justify-center">
                        <Button
                            asChild
                            className="d2d-gradient-bg rounded-xl border-0 text-white"
                        >
                            <Link href="/">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Return to Homepage
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
