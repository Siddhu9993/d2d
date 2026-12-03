import { useForm, usePage } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { MentorProfile } from '@/types/dream2dev';

type AdminMentorEditProps = {
    mentor: MentorProfile;
};

function linesToArray(text: string): string[] {
    return text
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line !== '');
}

export default function AdminMentorEditPage({ mentor }: AdminMentorEditProps) {
    const { flash } = usePage().props;

    const [expertiseText, setExpertiseText] = useState(
        mentor.expertise?.join('\n') ?? '',
    );
    const [achievementsText, setAchievementsText] = useState(
        mentor.achievements?.join('\n') ?? '',
    );

    const { data, setData, post, processing, errors, transform } = useForm<{
        name: string;
        designation: string;
        biography: string;
        profile_image_url: string;
        profile_image_file: File | null;
        expertise: string[];
        achievements: string[];
        social_links: {
            youtube: string;
            instagram: string;
            linkedin: string;
            github: string;
            website: string;
        };
        _method: string;
    }>({
        name: mentor.name,
        designation: mentor.designation,
        biography: mentor.biography,
        profile_image_url: mentor.profile_image_url ?? '',
        profile_image_file: null,
        expertise: mentor.expertise ?? [],
        achievements: mentor.achievements ?? [],
        social_links: {
            youtube: mentor.social_links?.youtube ?? '',
            instagram: mentor.social_links?.instagram ?? '',
            linkedin: mentor.social_links?.linkedin ?? '',
            github: mentor.social_links?.github ?? '',
            website: mentor.social_links?.website ?? '',
        },
        _method: 'put',
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        transform((current) => ({
            ...current,
            expertise: linesToArray(expertiseText),
            achievements: linesToArray(achievementsText),
        }));

        post('/admin/mentor', {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            title="Mentor Profile"
            heading="Mentor Profile Management"
            description="Changes sync immediately to the public Mentor and Home pages"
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
                                Mentor Identity & Biography
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="mentor-name">Name</Label>
                                <Input
                                    id="mentor-name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.name && (
                                    <p className="text-xs text-red-400">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="mentor-designation">
                                    Designation
                                </Label>
                                <Input
                                    id="mentor-designation"
                                    value={data.designation}
                                    onChange={(e) =>
                                        setData('designation', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.designation && (
                                    <p className="text-xs text-red-400">
                                        {errors.designation}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="mentor-bio">Biography</Label>
                                <Textarea
                                    id="mentor-bio"
                                    rows={5}
                                    value={data.biography}
                                    onChange={(e) =>
                                        setData('biography', e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.biography && (
                                    <p className="text-xs text-red-400">
                                        {errors.biography}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="mentor-img-url">
                                    Profile Image URL
                                </Label>
                                <Input
                                    id="mentor-img-url"
                                    value={data.profile_image_url}
                                    onChange={(e) =>
                                        setData(
                                            'profile_image_url',
                                            e.target.value,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.profile_image_url && (
                                    <p className="text-xs text-red-400">
                                        {errors.profile_image_url}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="mentor-img-file">
                                    Or Upload Profile Image (JPG, PNG, WEBP, max
                                    2MB)
                                </Label>
                                <Input
                                    id="mentor-img-file"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(e) =>
                                        setData(
                                            'profile_image_file',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-slate-300"
                                />
                                {errors.profile_image_file && (
                                    <p className="text-xs text-red-400">
                                        {errors.profile_image_file}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Expertise & Social Links
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="mentor-expertise">
                                    Areas of Expertise (one per line)
                                </Label>
                                <Textarea
                                    id="mentor-expertise"
                                    rows={6}
                                    value={expertiseText}
                                    onChange={(e) =>
                                        setExpertiseText(e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.expertise && (
                                    <p className="text-xs text-red-400">
                                        {errors.expertise}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="mentor-achievements">
                                    Verified Highlights (optional, one per line)
                                </Label>
                                <Textarea
                                    id="mentor-achievements"
                                    rows={6}
                                    value={achievementsText}
                                    onChange={(e) =>
                                        setAchievementsText(e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            {(
                                [
                                    'youtube',
                                    'instagram',
                                    'linkedin',
                                    'github',
                                    'website',
                                ] as const
                            ).map((platform) => (
                                <div key={platform} className="space-y-1.5">
                                    <Label
                                        htmlFor={`social-${platform}`}
                                        className="capitalize"
                                    >
                                        {platform} URL
                                    </Label>
                                    <Input
                                        id={`social-${platform}`}
                                        value={data.social_links[platform]}
                                        onChange={(e) =>
                                            setData('social_links', {
                                                ...data.social_links,
                                                [platform]: e.target.value,
                                            })
                                        }
                                        placeholder="https://..."
                                        className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                    />
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                        >
                            <Save className="mr-1.5 h-4 w-4" />
                            {processing ? 'Saving...' : 'Save Mentor Profile'}
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
