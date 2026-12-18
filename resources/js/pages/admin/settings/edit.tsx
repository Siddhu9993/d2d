import { useForm, usePage } from '@inertiajs/react';
import { Save } from 'lucide-react';
import type { FormEvent } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { SiteSettings } from '@/types/dream2dev';

type AdminSiteSettingsEditProps = {
    settings: SiteSettings;
};

export default function AdminSiteSettingsEditPage({
    settings,
}: AdminSiteSettingsEditProps) {
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors } = useForm<{
        brand_name: string;
        tagline: string;
        hero_headline: string;
        hero_subheadline: string;
        about_summary: string;
        brand_story: string;
        mission: string;
        vision: string;
        teaching_philosophy: string;
        contact_email: string;
        contact_phone: string;
        whatsapp_number: string;
        contact_location: string;
        business_hours: string;
        google_maps_embed_url: string;
        instagram_url: string;
        youtube_url: string;
        footer_text: string;
        seo_title: string;
        seo_description: string;
        seo_og_image_url: string;
        seo_og_image_file: File | null;
        ga4_measurement_id: string;
        gsc_verification_code: string;
        admin_notification_email: string;
        notify_admin_on_enquiry: boolean;
        _method: string;
    }>({
        brand_name: settings.brand_name,
        tagline: settings.tagline,
        hero_headline: settings.hero_headline,
        hero_subheadline: settings.hero_subheadline,
        about_summary: settings.about_summary,
        brand_story: settings.brand_story,
        mission: settings.mission,
        vision: settings.vision,
        teaching_philosophy: settings.teaching_philosophy,
        contact_email: settings.contact_email ?? '',
        contact_phone: settings.contact_phone ?? '',
        whatsapp_number: settings.whatsapp_number ?? '',
        contact_location: settings.contact_location ?? '',
        business_hours: settings.business_hours ?? '',
        google_maps_embed_url: settings.google_maps_embed_url ?? '',
        instagram_url: settings.instagram_url ?? '',
        youtube_url: settings.youtube_url ?? '',
        footer_text: settings.footer_text,
        seo_title: settings.seo_title ?? '',
        seo_description: settings.seo_description ?? '',
        seo_og_image_url: settings.seo_og_image_url ?? '',
        seo_og_image_file: null,
        ga4_measurement_id: settings.ga4_measurement_id ?? '',
        gsc_verification_code: settings.gsc_verification_code ?? '',
        admin_notification_email: settings.admin_notification_email ?? '',
        notify_admin_on_enquiry: settings.notify_admin_on_enquiry ?? true,
        _method: 'put',
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/admin/settings', {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            title="Site & SEO Settings"
            heading="Website Content & SEO Settings"
            description="Manage homepage copy, About messaging, contact channels, footer text, and SEO metadata"
        >
            <div className="space-y-6">
                {flash?.status && (
                    <Alert className="border-[#00B8F8]/35 bg-[#0070F8]/15 text-slate-100">
                        <AlertDescription>{flash.status}</AlertDescription>
                    </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Brand & Hero Messaging
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="set-brand">Brand Name</Label>
                                <Input
                                    id="set-brand"
                                    value={data.brand_name}
                                    onChange={(e) =>
                                        setData('brand_name', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.brand_name && (
                                    <p className="text-xs text-red-400">
                                        {errors.brand_name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-tagline">Tagline</Label>
                                <Input
                                    id="set-tagline"
                                    value={data.tagline}
                                    onChange={(e) =>
                                        setData('tagline', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="set-hero-headline">
                                    Hero Headline
                                </Label>
                                <Input
                                    id="set-hero-headline"
                                    value={data.hero_headline}
                                    onChange={(e) =>
                                        setData('hero_headline', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="set-hero-sub">
                                    Hero Subheadline
                                </Label>
                                <Textarea
                                    id="set-hero-sub"
                                    rows={3}
                                    value={data.hero_subheadline}
                                    onChange={(e) =>
                                        setData(
                                            'hero_subheadline',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                About Story, Mission, Vision & Philosophy
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="set-about-summary">
                                    About Summary
                                </Label>
                                <Textarea
                                    id="set-about-summary"
                                    rows={2}
                                    value={data.about_summary}
                                    onChange={(e) =>
                                        setData('about_summary', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-story">Brand Story</Label>
                                <Textarea
                                    id="set-story"
                                    rows={4}
                                    value={data.brand_story}
                                    onChange={(e) =>
                                        setData('brand_story', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="set-mission">Mission</Label>
                                    <Textarea
                                        id="set-mission"
                                        rows={3}
                                        value={data.mission}
                                        onChange={(e) =>
                                            setData('mission', e.target.value)
                                        }
                                        className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="set-vision">Vision</Label>
                                    <Textarea
                                        id="set-vision"
                                        rows={3}
                                        value={data.vision}
                                        onChange={(e) =>
                                            setData('vision', e.target.value)
                                        }
                                        className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-philosophy">
                                    Teaching Philosophy
                                </Label>
                                <Textarea
                                    id="set-philosophy"
                                    rows={3}
                                    value={data.teaching_philosophy}
                                    onChange={(e) =>
                                        setData(
                                            'teaching_philosophy',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Contact, Social & Footer
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="set-email">Contact Email</Label>
                                <Input
                                    id="set-email"
                                    type="email"
                                    value={data.contact_email}
                                    onChange={(e) =>
                                        setData('contact_email', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-phone">Contact Phone</Label>
                                <Input
                                    id="set-phone"
                                    value={data.contact_phone}
                                    onChange={(e) =>
                                        setData('contact_phone', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-whatsapp">
                                    WhatsApp Business Number
                                </Label>
                                <Input
                                    id="set-whatsapp"
                                    value={data.whatsapp_number}
                                    onChange={(e) =>
                                        setData(
                                            'whatsapp_number',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="+91..."
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-hours">
                                    Business / Enquiry Hours
                                </Label>
                                <Input
                                    id="set-hours"
                                    value={data.business_hours}
                                    onChange={(e) =>
                                        setData(
                                            'business_hours',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Mon-Sat, 10:00 AM - 7:00 PM IST"
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="set-maps">
                                    Google Maps Embed URL
                                </Label>
                                <Input
                                    id="set-maps"
                                    value={data.google_maps_embed_url}
                                    onChange={(e) =>
                                        setData(
                                            'google_maps_embed_url',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="https://www.google.com/maps/embed?..."
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-location">Location</Label>
                                <Input
                                    id="set-location"
                                    value={data.contact_location}
                                    onChange={(e) =>
                                        setData(
                                            'contact_location',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-yt">
                                    YouTube Channel URL
                                </Label>
                                <Input
                                    id="set-yt"
                                    value={data.youtube_url}
                                    onChange={(e) =>
                                        setData('youtube_url', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-ig">Instagram URL</Label>
                                <Input
                                    id="set-ig"
                                    value={data.instagram_url}
                                    onChange={(e) =>
                                        setData('instagram_url', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="set-footer">Footer Text</Label>
                                <Textarea
                                    id="set-footer"
                                    rows={2}
                                    value={data.footer_text}
                                    onChange={(e) =>
                                        setData('footer_text', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                SEO & Open Graph Metadata
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="set-seo-title">
                                    Default Meta Title
                                </Label>
                                <Input
                                    id="set-seo-title"
                                    value={data.seo_title}
                                    onChange={(e) =>
                                        setData('seo_title', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="set-seo-desc">
                                    Default Meta Description
                                </Label>
                                <Textarea
                                    id="set-seo-desc"
                                    rows={2}
                                    value={data.seo_description}
                                    onChange={(e) =>
                                        setData(
                                            'seo_description',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-og-url">
                                    Open Graph Image URL
                                </Label>
                                <Input
                                    id="set-og-url"
                                    value={data.seo_og_image_url}
                                    onChange={(e) =>
                                        setData(
                                            'seo_og_image_url',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-og-file">
                                    Or Upload Open Graph Image
                                </Label>
                                <Input
                                    id="set-og-file"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(e) =>
                                        setData(
                                            'seo_og_image_file',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-slate-300"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-ga4">
                                    GA4 Measurement ID
                                </Label>
                                <Input
                                    id="set-ga4"
                                    value={data.ga4_measurement_id}
                                    onChange={(e) =>
                                        setData(
                                            'ga4_measurement_id',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="G-XXXXXXXXXX"
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-gsc">
                                    Google Search Console Verification Code
                                </Label>
                                <Input
                                    id="set-gsc"
                                    value={data.gsc_verification_code}
                                    onChange={(e) =>
                                        setData(
                                            'gsc_verification_code',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="set-admin-notify-email">
                                    Admin Notification Email
                                </Label>
                                <Input
                                    id="set-admin-notify-email"
                                    type="email"
                                    value={data.admin_notification_email}
                                    onChange={(e) =>
                                        setData(
                                            'admin_notification_email',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="flex items-center gap-2 pt-6">
                                <input
                                    id="set-notify-admin"
                                    type="checkbox"
                                    checked={data.notify_admin_on_enquiry}
                                    onChange={(e) =>
                                        setData(
                                            'notify_admin_on_enquiry',
                                            e.target.checked,
                                        )
                                    }
                                    className="rounded border-[#00B8F8]/30 bg-[#0D0D1B]"
                                />
                                <Label
                                    htmlFor="set-notify-admin"
                                    className="cursor-pointer text-xs text-slate-300"
                                >
                                    Email admin when a new student enquiry is
                                    submitted
                                </Label>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                        >
                            <Save className="mr-1.5 h-4 w-4" />
                            {processing ? 'Saving...' : 'Save Site Settings'}
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
