export type SharedBrand = {
    name: string;
    tagline: string;
    contact_email: string | null;
    contact_location: string | null;
    instagram_url: string | null;
    youtube_url: string | null;
    footer_text: string;
    seo_title?: string | null;
    seo_description?: string | null;
    seo_og_image_url?: string | null;
};

export type PaginationMeta = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
};

export type PaginatedData<T> = {
    data: T[];
    meta: PaginationMeta;
};

export type EnquirySuccessFlash = {
    id: string;
    course_title: string;
    message: string;
};

export type CourseDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type Course = {
    id: string;
    title: string;
    slug: string;
    category: string;
    description: string;
    thumbnail_url: string | null;
    difficulty: CourseDifficulty;
    technologies: string[];
    syllabus_summary: string[];
    learning_outcomes?: string[];
    prerequisites?: string[];
    duration: string | null;
    is_featured: boolean;
    is_published: boolean;
    sort_order: number;
    created_at?: string;
    updated_at?: string;
};

export type YoutubeVideo = {
    id: string;
    title: string;
    description: string;
    youtube_url: string;
    youtube_id: string;
    thumbnail_url: string | null;
    category: string;
    is_featured: boolean;
    is_visible: boolean;
    sort_order: number;
    created_at?: string;
    updated_at?: string;
};

export type MentorSocialLinks = {
    youtube?: string | null;
    instagram?: string | null;
    linkedin?: string | null;
    github?: string | null;
    website?: string | null;
};

export type MentorProfile = {
    id: string;
    name: string;
    designation: string;
    biography: string;
    profile_image_url: string | null;
    expertise: string[];
    achievements: string[];
    social_links: MentorSocialLinks;
    updated_at?: string;
};

export type SiteSettings = {
    id: string;
    brand_name: string;
    tagline: string;
    hero_headline: string;
    hero_subheadline: string;
    about_summary: string;
    brand_story: string;
    mission: string;
    vision: string;
    teaching_philosophy: string;
    contact_email: string | null;
    contact_phone: string | null;
    contact_location: string | null;
    instagram_url: string | null;
    youtube_url: string | null;
    footer_text: string;
    seo_title?: string | null;
    seo_description?: string | null;
    seo_og_image_url?: string | null;
    updated_at?: string;
};

export type EnquiryStatus =
    | 'new'
    | 'contacted'
    | 'interested'
    | 'converted'
    | 'rejected';

export type Enquiry = {
    id: string;
    full_name: string;
    phone: string;
    email: string;
    course_id: string | null;
    course_title: string;
    course_slug: string | null;
    message: string;
    status: EnquiryStatus;
    follow_up_at: string | null;
    is_archived: boolean;
    created_at?: string;
    updated_at?: string;
};

export type EnquiryNote = {
    id: string;
    enquiry_id: string;
    admin_user_id: string;
    admin_name: string;
    note: string;
    created_at?: string;
};

export type ActivityLog = {
    id: string;
    admin_user_id: string | null;
    admin_email: string | null;
    action: string;
    subject_type: string | null;
    subject_id: string | null;
    description: string;
    ip_address: string | null;
    created_at?: string;
};
