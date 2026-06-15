/**
 * Studio Content Data — Hatim Sampalwala
 *
 * This file contains all content items for the Studio monitor tower.
 * Each item is displayed on a monitor in the tower.
 *
 * Platform keys are kept as 'youtube' | 'blog' | 'tiktok' because the
 * monitor shapes/textures in StudioRoom.jsx are wired to these keys:
 *   youtube -> TV (big screen)      -> Media & Marketing roles
 *   blog    -> Desktop monitor      -> SEO & Operations work
 *   tiktok  -> Phone (vertical)     -> Social Media management
 * Only the displayed labels/colors below change what the user sees.
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF6B35',
        accentColor: '#cc4a1d',
        icon: '📣',
        label: 'Media & Marketing',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '🔍',
        label: 'SEO & Operations',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📱',
        label: 'Social Media',
        shape: 'phone', // Vertical phone
    },
};

// All entries below are real roles/work from Hatim's resume.
// `date` (ISO) is only used for sorting / the "ON AIR" badge.
// `dateLabel` is what gets displayed in the overlay.
const RAW_CONTENT_DATA = [
    // ============ Media & Marketing (TV monitors) ============
    {
        id: 'media-django',
        platform: 'youtube',
        title: 'Solutions Intern — Django',
        description: 'Working as a Solutions Intern at Django in Mumbai (on-site). Hands-on with social media marketing and dashboard metrics — tracking campaign performance and turning numbers into actionable insights.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2026-03-01',
        dateLabel: 'Mar 2026 – Present',
    },
    {
        id: 'media-talaash',
        platform: 'youtube',
        title: 'Head of Media — Talaash (Jai Hind BMS)',
        description: 'Led the media department for Talaash, a Jai Hind College BMS initiative. Owned the social media presence and photography coverage for the event from September to December 2025.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2025-09-01',
        dateLabel: 'Sep – Dec 2025',
    },
    {
        id: 'media-nexus',
        platform: 'youtube',
        title: 'Head of Media — Digital Nexus (Jai Hind)',
        description: 'Led the media department for Jai Hind College\'s digital initiative, Digital Nexus. Designed creatives and managed visual content using Canva and other design tools.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2024-11-01',
        dateLabel: 'Nov 2024 – Mar 2025',
    },

    // ============ SEO & Operations (Desktop monitors) ============
    {
        id: 'seo-sushil-audits',
        platform: 'blog',
        title: 'SEO Audits — Sushil Finance',
        description: 'Conducted SEO audits to improve website performance: reviewed sites for speed, layout and content improvements, and identified ranking opportunities across key pages.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2025-04-01',
        dateLabel: 'Apr – Jun 2025',
    },
    {
        id: 'seo-sushil-research',
        platform: 'blog',
        title: 'Keyword & Competitor Research — Sushil Finance',
        description: 'Performed keyword research for better search rankings and analyzed competitor sites to understand market trends. Tools used: Semrush, Ahrefs and Screaming Frog.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2025-05-01',
        dateLabel: 'Apr – Jun 2025',
    },
    {
        id: 'ops-fulus-content',
        platform: 'blog',
        title: 'Content, SEO & AEO — Fulus',
        description: 'Creating and managing website content using AI tools, optimizing it for SEO and AEO to improve search visibility, and collaborating with influencers to grow brand visibility and engagement.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2024-09-01',
        dateLabel: 'Sep 2024 – Present',
    },
    {
        id: 'ops-fulus-logistics',
        platform: 'blog',
        title: 'Order Operations — Fulus',
        description: 'Managing order packing and timely delivery (4+ orders fulfilled in 3 weeks) and coordinating logistics for smooth pickups and deliveries.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2024-10-01',
        dateLabel: 'Sep 2024 – Present',
    },

    // ============ Social Media (Phones) ============
    {
        id: 'social-toykingdom-content',
        platform: 'tiktok',
        title: 'Instagram & Facebook — Toy Kingdom',
        description: 'Managing social media posts and engagement for Toy Kingdom across Instagram and Facebook (1.6k+ followers). Curating 3–4 Reels and posts every week.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2025-08-01',
        dateLabel: 'Aug 2025 – Present',
    },
    {
        id: 'social-toykingdom-ecom',
        platform: 'tiktok',
        title: 'Ecommerce & Customer Care — Toy Kingdom',
        description: 'Supporting ecommerce tasks and handling customer queries, maintaining customer communication that helped drive 88k+ profile visits in the last 30 days.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2025-08-15',
        dateLabel: 'Aug 2025 – Present',
    },
    {
        id: 'social-socialedit',
        platform: 'tiktok',
        title: 'Social Media Manager — The Social Edit',
        description: 'Managing Instagram posts and engagement at The Social Edit, curating content for 2–3 brands every month.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2026-01-01',
        dateLabel: 'Jan 2026 – Present',
    },
    {
        id: 'social-personal',
        platform: 'tiktok',
        title: 'Personal Branding on Instagram',
        description: 'Active on Instagram building a personal brand and creating content for clients alongside ongoing brand work.',
        frontTexture: null,
        thumbnail: null,
        url: null,
        date: '2025-01-01',
        dateLabel: 'Ongoing',
    },
];

// No custom screen textures — every monitor uses the generic hand-drawn
// device fronts (tv_front / monitor_front / phone_front) from StudioRoom.
export const CONTENT_DATA = RAW_CONTENT_DATA;

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
