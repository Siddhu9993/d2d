export type SharedBrand = {
    name: string;
    tagline: string;
    contact_email: string | null;
    contact_phone?: string | null;
    contact_location: string | null;
    whatsapp_number?: string | null;
    business_hours?: string | null;
    google_maps_embed_url?: string | null;
    instagram_url: string | null;
    youtube_url: string | null;
    footer_text: string;
    seo_title?: string | null;
    seo_description?: string | null;
    seo_og_image_url?: string | null;
    ga4_measurement_id?: string | null;
    gsc_verification_code?: string | null;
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
    reference_code?: string | null;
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
    practical_projects?: string[];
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
    whatsapp_number?: string | null;
    business_hours?: string | null;
    google_maps_embed_url?: string | null;
    instagram_url: string | null;
    youtube_url: string | null;
    footer_text: string;
    seo_title?: string | null;
    seo_description?: string | null;
    seo_og_image_url?: string | null;
    ga4_measurement_id?: string | null;
    gsc_verification_code?: string | null;
    admin_notification_email?: string | null;
    notify_admin_on_enquiry?: boolean;
    updated_at?: string;
};

export type EnquiryStatus =
    | 'new'
    | 'contacted'
    | 'interested'
    | 'follow_up_required'
    | 'converted'
    | 'closed'
    | 'not_interested'
    | 'rejected';

export type EnquiryStatusHistoryItem = {
    status: string;
    changed_at: string;
    changed_by: string | null;
    note?: string | null;
};

export type Enquiry = {
    id: string;
    reference_code?: string;
    full_name: string;
    phone: string;
    email: string;
    course_id: string | null;
    course_title: string;
    course_slug: string | null;
    education?: string | null;
    experience_level?: string | null;
    preferred_mode?: string | null;
    preferred_contact_method?: string | null;
    source_page?: string | null;
    status_history?: EnquiryStatusHistoryItem[];
    message: string;
    status: EnquiryStatus;
    follow_up_at: string | null;
    is_archived: boolean;
    created_at?: string;
    updated_at?: string;
};

export type Testimonial = {
    id: string;
    name: string;
    role_or_company: string | null;
    course_title: string | null;
    course_slug: string | null;
    feedback: string;
    avatar_url: string | null;
    is_published: boolean;
    is_featured: boolean;
    sort_order: number;
    created_at?: string;
};

export type Faq = {
    id: string;
    question: string;
    answer: string;
    category: string;
    is_published: boolean;
    sort_order: number;
};

export type BlogPost = {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    category: string;
    tags: string[];
    featured_image_url: string | null;
    author_name: string;
    reading_time_minutes: number;
    is_featured: boolean;
    is_published: boolean;
    seo_title: string | null;
    seo_description: string | null;
    published_at?: string | null;
    created_at?: string;
    updated_at?: string;
};

export type ContactMessageStatus = 'unread' | 'read' | 'resolved';

export type ContactMessage = {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    subject: string;
    message: string;
    status: ContactMessageStatus;
    resolved_at?: string | null;
    created_at?: string;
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
