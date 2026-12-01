export interface User {
    id: number;
    name: string;
    email: string;
    role: 'super_admin' | 'admin' | 'editor' | 'sales';
    two_factor_enabled: boolean;
    created_at?: string;
}

export interface ServiceFeature {
    title: string;
    description: string;
    icon?: string;
}

export interface ServiceFaq {
    question: string;
    answer: string;
}

export interface Service {
    id: number;
    slug: string;
    name: string;
    tagline: string;
    description: string;
    icon: string;
    illustration_type: string;
    features: ServiceFeature[];
    faqs: ServiceFaq[];
    tech_stack: string[];
    sort_order: number;
    is_active: boolean;
    meta_title?: string;
    meta_description?: string;
}

export interface ProductFeature {
    title: string;
    description: string;
}

export interface Product {
    id: number;
    slug: string;
    name: string;
    tagline: string;
    description: string;
    category: string;
    image_url?: string | null;
    gallery?: string[] | null;
    features?: ProductFeature[] | null;
    highlights?: string[] | null;
    external_url?: string | null;
    is_featured: boolean;
    is_published: boolean;
    sort_order: number;
    meta_title?: string | null;
    meta_description?: string | null;
}

export interface Announcement {
    id: number;
    title: string;
    slug: string;
    summary: string;
    content?: string | null;
    badge?: string | null;
    link_url?: string | null;
    is_published: boolean;
    published_at?: string | null;
    expires_at?: string | null;
    sort_order: number;
}

export interface AiKnowledgeSource {
    id: number;
    title: string;
    category: string;
    content: string;
    source_type: string;
    keywords?: string[] | null;
    is_approved: boolean;
    is_active: boolean;
    priority: number;
    updater?: User | null;
    created_at?: string;
    updated_at?: string;
}

export interface ChatMessageItem {
    id: number;
    chat_session_id: number;
    sender_type: 'visitor' | 'bot' | 'agent';
    message: string;
    sources?: Array<{ title: string; url?: string | null; source_type?: string }> | null;
    provider?: string | null;
    is_error?: boolean;
    error_message?: string | null;
    created_at: string;
}

export interface ChatSessionItem {
    id: number;
    session_token: string;
    visitor_name?: string | null;
    visitor_email?: string | null;
    visitor_phone?: string | null;
    visitor_company?: string | null;
    interested_item?: string | null;
    lead_id?: number | null;
    lead?: Lead | null;
    ip_address?: string | null;
    last_message_at?: string | null;
    message_count: number;
    status: string;
    messages?: ChatMessageItem[];
    created_at: string;
    updated_at: string;
}

export interface ProjectResult {
    metric: string;
    label: string;
}

export interface ProjectMedia {
    id: number;
    project_id: number;
    file_path: string;
    type: 'screenshot' | 'mockup' | 'logo';
    caption?: string;
    sort_order: number;
}

export interface Project {
    id: number;
    slug: string;
    title: string;
    client_name: string;
    category: 'healthcare' | 'education' | 'fitness' | 'beauty' | 'enterprise' | 'ai' | 'analytics';
    excerpt: string;
    challenge: string;
    solution: string;
    results: ProjectResult[];
    tech_stack: string[];
    live_url?: string;
    is_featured: boolean;
    sort_order: number;
    media?: ProjectMedia[];
    meta_title?: string;
    meta_description?: string;
}

export interface Post {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    cover_image: string;
    author?: User;
    category: string;
    tags: string[];
    reading_time_minutes: number;
    is_published: boolean;
    published_at?: string;
    meta_title?: string;
    meta_description?: string;
}

export interface LeadNote {
    id: number;
    lead_id: number;
    user?: User;
    note: string;
    created_at: string;
}

export interface Lead {
    id: number;
    type: 'contact' | 'quote' | 'ai_chat';
    source?: string;
    name: string;
    email: string;
    phone?: string;
    company?: string;
    service_interested?: string;
    budget_range?: string;
    timeline?: string;
    message?: string;
    metadata?: Record<string, any>;
    status: 'new' | 'contacted' | 'qualified' | 'won' | 'lost';
    follow_up_status?: 'pending' | 'scheduled' | 'followed_up' | 'closed';
    consent_given?: boolean;
    consent_given_at?: string | null;
    assigned_to?: User;
    chat_session_id?: number | null;
    chat_session?: ChatSessionItem | null;
    notes?: LeadNote[];
    ip_address?: string;
    created_at: string;
    updated_at: string;
}

export interface QuoteRequest {
    id: number;
    lead_id: number;
    project_type: string;
    selected_features: string[];
    platform: string[];
    estimated_min_usd: number;
    estimated_max_usd: number;
    estimated_min_etb: number;
    estimated_max_etb: number;
    timeline_weeks: number;
    created_at: string;
}

export interface Testimonial {
    id: number;
    client_name: string;
    client_title: string;
    company_name: string;
    quote: string;
    rating: number;
    avatar_url?: string;
    is_featured: boolean;
    sort_order: number;
}

export interface ClientLogo {
    id: number;
    name: string;
    logo_url: string;
    industry: string;
    website_url?: string;
    is_featured: boolean;
    sort_order: number;
}

export interface TeamMember {
    id: number;
    name: string;
    role: string;
    bio: string;
    photo_url?: string | null;
    linkedin_url?: string | null;
    twitter_url?: string | null;
    sort_order: number;
    is_active?: boolean;
}

export interface FaqItem {
    id: number;
    category: string;
    question: string;
    answer: string;
    sort_order: number;
    is_active?: boolean;
}

export interface PageBlock {
    id: number;
    page_key: string;
    section_key: string;
    content: Record<string, any>;
}

export interface PageItem {
    id: number;
    title: string;
    slug: string;
    subtitle?: string;
    content?: string;
    layout: string;
    is_published: boolean;
    is_system: boolean;
    meta_title?: string;
    meta_description?: string;
    sort_order: number;
    updated_at?: string;
}

export interface MenuItemType {
    id: number;
    menu_id: number;
    parent_id?: number | null;
    label: string;
    url: string;
    target: string;
    badge?: string | null;
    icon?: string | null;
    sort_order: number;
    is_active: boolean;
}

export interface MenuType {
    id: number;
    name: string;
    location: string;
    items?: MenuItemType[];
}

export interface PageProps<T = Record<string, unknown>> {
    auth: {
        user: User | null;
    };
    flash: {
        success: string | null;
        error: string | null;
        info: string | null;
    };
    company: {
        name: string;
        tagline?: string;
        logo?: string | null;
        favicon?: string | null;
        taglines: string[];
        currentTagline: string;
        phone: string;
        email: string;
        whatsapp: string;
        address?: string;
        domain: string;
        brand_color?: string;
        brand_text_color?: string;
        default_theme?: string;
        hero_typewriter_effect?: boolean;
        ai_enabled?: boolean;
        social?: {
            linkedin?: string;
            twitter?: string;
            facebook?: string;
            telegram?: string;
            github?: string;
        };
    };
    navigation?: {
        hasPortfolio: boolean;
        services: Array<{ id: number; slug: string; name: string; tagline: string; icon: string }>;
        products: Array<{ id: number; slug: string; name: string; category: string }>;
        announcements: Array<{ id: number; title: string; slug: string; summary: string; badge?: string | null; link_url?: string | null }>;
    };
    locale: string;
    [key: string]: any;
}
