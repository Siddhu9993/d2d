import { Head, usePage } from '@inertiajs/react';
import type { SharedBrand } from '@/types/dream2dev';

type SeoHeadProps = {
    title: string;
    description?: string | null;
    path?: string;
    imageUrl?: string | null;
    type?: 'website' | 'article';
    jsonLd?: Record<string, unknown> | Array<Record<string, unknown>> | null;
};

export function SeoHead({
    title,
    description,
    path,
    imageUrl,
    type = 'website',
    jsonLd = null,
}: SeoHeadProps) {
    const { brand } = usePage().props as {
        brand?: SharedBrand;
    };

    const resolvedDescription =
        description?.trim() ||
        brand?.seo_description?.trim() ||
        'Learn programming, master core technology, build real-world projects, and grow from learner to developer with Dream2Dev.';

    const resolvedImage =
        imageUrl?.trim() ||
        brand?.seo_og_image_url?.trim() ||
        '/images/dream2dev-logo.jpg';

    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const pathname =
        path ??
        (typeof window !== 'undefined' ? window.location.pathname : '/');
    const canonicalUrl = origin ? `${origin}${pathname}` : pathname;
    const ogImage =
        resolvedImage.startsWith('/') && origin
            ? `${origin}${resolvedImage}`
            : resolvedImage;

    const ga4Id = brand?.ga4_measurement_id?.trim() || null;
    const gscCode = brand?.gsc_verification_code?.trim() || null;

    return (
        <Head title={title}>
            <meta name="description" content={resolvedDescription} />
            <link rel="canonical" href={canonicalUrl} />
            {gscCode && (
                <meta name="google-site-verification" content={gscCode} />
            )}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={resolvedDescription} />
            <meta property="og:type" content={type} />
            <meta property="og:url" content={canonicalUrl} />
            <meta
                property="og:site_name"
                content={brand?.name ?? 'Dream2Dev'}
            />
            <meta property="og:image" content={ogImage} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={resolvedDescription} />
            {ga4Id && (
                <script
                    async
                    src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`}
                />
            )}
            {jsonLd && (
                <script type="application/ld+json">
                    {JSON.stringify(jsonLd)}
                </script>
            )}
        </Head>
    );
}
