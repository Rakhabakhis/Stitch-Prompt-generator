// ============================================
// Google Stitch Prompt Generator — Engine
// ============================================

const PRESETS = {
    'saas-landing': {
        pageType: 'landing-page', platform: 'desktop', industry: 'tech-saas',
        concepts: ['minimalist', 'glassmorphism'], typography: 'sans-modern',
        framework: 'html-css', themePreset: 'midnight',
        components: ['navbar', 'hero', 'features', 'pricing', 'cta', 'footer'],
        description: 'Modern SaaS landing page with clear value proposition and conversion-focused layout'
    },
    'ecommerce-product': {
        pageType: 'e-commerce', platform: 'responsive', industry: 'e-commerce',
        concepts: ['elegant', 'minimalist'], typography: 'sans-modern',
        framework: 'html-css', themePreset: 'snow',
        components: ['navbar', 'hero', 'card-grid', 'sidebar', 'footer'],
        description: 'E-commerce product listing with filters, product cards, and shopping cart integration'
    },
    'portfolio': {
        pageType: 'portfolio', platform: 'desktop', industry: 'creative',
        concepts: ['minimalist', 'futuristic'], typography: 'mixed',
        framework: 'html-css', themePreset: 'aurora',
        components: ['navbar', 'hero', 'card-grid', 'cta', 'footer'],
        description: 'Creative portfolio showcasing projects with smooth animations and bold typography'
    },
    'dashboard': {
        pageType: 'dashboard', platform: 'desktop', industry: 'tech-saas',
        concepts: ['corporate', 'minimalist'], typography: 'sans-modern',
        framework: 'react', themePreset: 'midnight',
        components: ['navbar', 'sidebar', 'chart', 'card-grid', 'modal'],
        description: 'Admin dashboard with data visualization, tables, and real-time analytics widgets'
    },
    'mobile-app': {
        pageType: 'mobile-app', platform: 'mobile', industry: 'tech-saas',
        concepts: ['playful', 'minimalist'], typography: 'sans-modern',
        framework: 'flutter', themePreset: 'sunset',
        components: ['navbar', 'hero', 'card-grid', 'form', 'cta'],
        description: 'Mobile app onboarding flow with engaging illustrations and smooth transitions'
    }
};

const THEME_COLORS = {
    midnight: { primary: '#6C5CE7', secondary: '#00cec9', accent: '#fd79a8', bg: '#0a0a12', surface: '#1a1a2e', text: '#f0f0f5' },
    aurora: { primary: '#00b894', secondary: '#6C5CE7', accent: '#fdcb6e', bg: '#0a1628', surface: '#122240', text: '#e8f4f8' },
    sunset: { primary: '#e17055', secondary: '#fdcb6e', accent: '#fd79a8', bg: '#1a0a0a', surface: '#2d1515', text: '#fff5f0' },
    ocean: { primary: '#0984e3', secondary: '#00cec9', accent: '#74b9ff', bg: '#0a1220', surface: '#132d4a', text: '#e8f0ff' },
    snow: { primary: '#2d3436', secondary: '#6C5CE7', accent: '#00b894', bg: '#ffffff', surface: '#f8f9fa', text: '#2d3436' },
    forest: { primary: '#00b894', secondary: '#55a68e', accent: '#fdcb6e', bg: '#0a1a14', surface: '#14332a', text: '#e8f8f0' },
    // Extended palettes for concept recommendations
    slate: { primary: '#4a5568', secondary: '#718096', accent: '#63b3ed', bg: '#f7fafc', surface: '#edf2f7', text: '#1a202c' },
    cyberpunk: { primary: '#00f5ff', secondary: '#ff006e', accent: '#8338ec', bg: '#0a0010', surface: '#150025', text: '#e0f7fa' },
    neon: { primary: '#39ff14', secondary: '#ff073a', accent: '#ff6b35', bg: '#050505', surface: '#0f0f0f', text: '#f0f0f0' },
    navy: { primary: '#1a365d', secondary: '#2b6cb0', accent: '#3182ce', bg: '#f0f4f8', surface: '#e2ecf6', text: '#1a202c' },
    steel: { primary: '#2d3748', secondary: '#4a5568', accent: '#667eea', bg: '#f7f8fa', surface: '#eef0f5', text: '#2d3748' },
    candy: { primary: '#ff6b9d', secondary: '#ffd93d', accent: '#6bcb77', bg: '#fff5f9', surface: '#ffe4ef', text: '#2d1b2e' },
    tropical: { primary: '#f7b731', secondary: '#20bf6b', accent: '#eb3b5a', bg: '#fffef5', surface: '#fff9e6', text: '#2c2c2c' },
    gold: { primary: '#b7860b', secondary: '#d4a017', accent: '#f0c040', bg: '#fefcf5', surface: '#fdf7e3', text: '#2c1a00' },
    rosegold: { primary: '#c9748f', secondary: '#e8a4b8', accent: '#f2c4d0', bg: '#fff8fa', surface: '#fdeef3', text: '#3d1c2a' },
    cream: { primary: '#8b4513', secondary: '#cd853f', accent: '#daa520', bg: '#fdf8f0', surface: '#f5ead8', text: '#3c2410' },
    matrix: { primary: '#00ff41', secondary: '#008f11', accent: '#00b33c', bg: '#0d0208', surface: '#0a1a0a', text: '#ccffcc' }
};

// Smart Color Recommendations per Design Concept
const CONCEPT_COLOR_RECOMMENDATIONS = {
    minimalist: [
        { key: 'snow', label: 'Clean White', desc: 'Pure & focused', colors: ['#2d3436', '#6C5CE7', '#00b894'] },
        { key: 'slate', label: 'Slate Gray', desc: 'Calm & neutral', colors: ['#4a5568', '#718096', '#63b3ed'] },
        { key: 'steel', label: 'Steel', desc: 'Professional minimal', colors: ['#2d3748', '#4a5568', '#667eea'] }
    ],
    glassmorphism: [
        { key: 'midnight', label: 'Midnight', desc: 'Deep glass effect', colors: ['#6C5CE7', '#00cec9', '#fd79a8'] },
        { key: 'ocean', label: 'Ocean', desc: 'Blue glass depth', colors: ['#0984e3', '#00cec9', '#74b9ff'] },
        { key: 'aurora', label: 'Aurora', desc: 'Northern glass glow', colors: ['#00b894', '#6C5CE7', '#fdcb6e'] }
    ],
    neubrutalism: [
        { key: 'neon', label: 'Electric Neon', desc: 'Bold & raw energy', colors: ['#39ff14', '#ff073a', '#ff6b35'] },
        { key: 'candy', label: 'Candy Pop', desc: 'Playful brutalism', colors: ['#ff6b9d', '#ffd93d', '#6bcb77'] },
        { key: 'sunset', label: 'Sunset Bold', desc: 'Warm bold contrast', colors: ['#e17055', '#fdcb6e', '#fd79a8'] }
    ],
    corporate: [
        { key: 'navy', label: 'Navy Pro', desc: 'Trusted & formal', colors: ['#1a365d', '#2b6cb0', '#3182ce'] },
        { key: 'steel', label: 'Steel Gray', desc: 'Modern corporate', colors: ['#2d3748', '#4a5568', '#667eea'] },
        { key: 'ocean', label: 'Corporate Blue', desc: 'Confident & clear', colors: ['#0984e3', '#00cec9', '#74b9ff'] }
    ],
    playful: [
        { key: 'candy', label: 'Candy', desc: 'Sweet & fun', colors: ['#ff6b9d', '#ffd93d', '#6bcb77'] },
        { key: 'tropical', label: 'Tropical', desc: 'Vibrant & joyful', colors: ['#f7b731', '#20bf6b', '#eb3b5a'] },
        { key: 'sunset', label: 'Sunset Fun', desc: 'Warm & energetic', colors: ['#e17055', '#fdcb6e', '#fd79a8'] }
    ],
    elegant: [
        { key: 'gold', label: 'Gold Luxe', desc: 'Luxury & premium', colors: ['#b7860b', '#d4a017', '#f0c040'] },
        { key: 'rosegold', label: 'Rose Gold', desc: 'Refined romance', colors: ['#c9748f', '#e8a4b8', '#f2c4d0'] },
        { key: 'cream', label: 'Cream & Ivory', desc: 'Timeless elegance', colors: ['#8b4513', '#cd853f', '#daa520'] }
    ],
    futuristic: [
        { key: 'cyberpunk', label: 'Cyberpunk', desc: 'Neon future vibes', colors: ['#00f5ff', '#ff006e', '#8338ec'] },
        { key: 'matrix', label: 'Matrix', desc: 'Digital & raw tech', colors: ['#00ff41', '#008f11', '#00b33c'] },
        { key: 'midnight', label: 'Dark Tech', desc: 'Deep space UI', colors: ['#6C5CE7', '#00cec9', '#fd79a8'] }
    ],
    retro: [
        { key: 'cream', label: 'Vintage Cream', desc: 'Classic nostalgia', colors: ['#8b4513', '#cd853f', '#daa520'] },
        { key: 'sunset', label: 'Retro Warm', desc: 'Warm 70s palette', colors: ['#e17055', '#fdcb6e', '#fd79a8'] },
        { key: 'tropical', label: 'Retro Pop', desc: '80s pop colors', colors: ['#f7b731', '#20bf6b', '#eb3b5a'] }
    ]
};

// Component recommendations per page type
const PAGE_COMPONENT_RECOMMENDATIONS = {
    'landing-page': ['navbar', 'hero', 'features', 'pricing', 'testimonials', 'cta', 'footer'],
    'dashboard': ['navbar', 'sidebar', 'chart', 'card-grid', 'modal'],
    'e-commerce': ['navbar', 'hero', 'card-grid', 'sidebar', 'form', 'footer'],
    'portfolio': ['navbar', 'hero', 'card-grid', 'cta', 'footer'],
    'blog': ['navbar', 'hero', 'card-grid', 'footer'],
    'login': ['form', 'modal'],
    'pricing': ['navbar', 'pricing', 'cta', 'footer'],
    'about': ['navbar', 'hero', 'features', 'testimonials', 'footer'],
    'contact': ['navbar', 'form', 'footer'],
    'mobile-app': ['navbar', 'hero', 'features', 'card-grid', 'cta'],
    'custom': ['navbar', 'hero', 'footer']
};

// Tone modifiers for prompt output
const TONE_MODIFIERS = {
    formal: {
        label: 'Formal',
        rolePrefix: 'As a',
        instruction: 'Please design',
        emphasis: 'Ensure strict adherence to',
        closing: 'All design decisions must follow industry best practices and standards.'
    },
    creative: {
        label: 'Creative',
        rolePrefix: 'Channel your inner',
        instruction: 'Create an imaginative and expressive',
        emphasis: 'Push the boundaries with',
        closing: 'Feel free to experiment with unexpected combinations while maintaining usability.'
    },
    technical: {
        label: 'Technical',
        rolePrefix: 'Acting as a',
        instruction: 'Architect and implement a technically precise',
        emphasis: 'Strictly follow specifications for',
        closing: 'Prioritize code quality, accessibility (WCAG 2.1 AA), and performance optimization.'
    }
};

const ROLE_MAP = {
    'tech-saas': 'Senior UI/UX Designer specializing in modern SaaS and technology products',
    'e-commerce': 'Senior UI/UX Designer specializing in high-converting e-commerce experiences',
    'healthcare': 'Senior UI/UX Designer specializing in clean, accessible healthcare interfaces',
    'education': 'Senior UI/UX Designer specializing in engaging, user-friendly educational platforms',
    'finance': 'Senior UI/UX Designer specializing in trustworthy, data-rich fintech interfaces',
    'creative': 'Senior UI/UX Designer specializing in bold, artistic creative portfolios and agency sites',
    'fnb': 'Senior UI/UX Designer specializing in appetizing, warm food & beverage brand experiences',
    'custom': 'Senior UI/UX Designer with expertise in modern web and mobile interface design'
};

const PAGE_DESCRIPTIONS = {
    'landing-page': 'Landing Page',
    'dashboard': 'Admin Dashboard',
    'e-commerce': 'E-commerce Page',
    'portfolio': 'Portfolio / Showcase Page',
    'blog': 'Blog / Article Page',
    'login': 'Authentication / Login Page',
    'pricing': 'Pricing / Plans Page',
    'about': 'About / Company Page',
    'contact': 'Contact Page',
    'mobile-app': 'Mobile Application Screen',
    'custom': 'Custom Page'
};

const CONCEPT_DESCRIPTORS = {
    minimalist: 'clean minimalist design with generous whitespace and focused content hierarchy',
    glassmorphism: 'glassmorphism aesthetics with frosted glass panels, backdrop blur, and translucent layers',
    neubrutalism: 'neubrutalist style with bold borders, bright accent colors, and raw geometric shapes',
    corporate: 'professional corporate design with structured layouts and trustworthy visual language',
    playful: 'playful, engaging design with vibrant colors, rounded shapes, and friendly micro-animations',
    elegant: 'elegant premium design with refined typography, subtle gradients, and luxurious feel',
    futuristic: 'futuristic sci-fi inspired design with neon accents, dark backgrounds, and tech aesthetics',
    retro: 'retro vintage-inspired design with nostalgic color palettes, textured backgrounds, and classic typography'
};

const TYPO_MAP = {
    'sans-modern': { heading: 'Inter', body: 'system sans-serif', desc: 'Modern sans-serif typography' },
    'serif-classic': { heading: 'Playfair Display', body: 'Georgia, serif', desc: 'Classic serif typography' },
    'mono-tech': { heading: 'JetBrains Mono', body: 'monospace', desc: 'Technical monospace typography' },
    'mixed': { heading: 'Outfit (sans-serif)', body: 'Lora (serif)', desc: 'Mixed typography with sans-serif headings and serif body' }
};

const COMPONENT_DETAILS = {
    navbar: 'Navigation bar — logo on left, menu links center, CTA button on right, sticky on scroll',
    hero: 'Hero section — large headline (H1), subheading, primary CTA button, and optional hero image/illustration',
    features: 'Features section — 3-column grid of feature cards with icons, titles, and short descriptions',
    pricing: 'Pricing section — 3-tier pricing cards with features list, highlighted recommended plan',
    cta: 'Call-to-Action section — gradient/accent background, bold headline, action button',
    footer: 'Footer — multi-column links layout, social media icons, copyright text',
    'card-grid': 'Card grid — responsive grid of content cards with images, titles, and metadata',
    sidebar: 'Sidebar — vertical navigation or filter panel with collapsible sections',
    form: 'Form section — input fields with labels, validation states, and submit button',
    modal: 'Modal/Dialog — centered overlay with backdrop, close button, and action buttons',
    chart: 'Data visualization — charts/graphs area with legend and interactive tooltips',
    testimonials: 'Testimonials — customer quote cards with avatar, name, role, and rating'
};

const FRAMEWORK_MAP = {
    'html-css': 'Clean, semantic HTML5 with vanilla CSS (no frameworks)',
    'tailwind': 'HTML with Tailwind CSS utility classes',
    'react': 'React components with JSX and CSS modules',
    'vue': 'Vue.js single-file components',
    'angular': 'Angular components with TypeScript',
    'flutter': 'Flutter widgets with Dart',
    'swiftui': 'SwiftUI views for iOS/macOS'
};

const PLATFORM_SPECS = {
    desktop: 'Desktop-first layout (min-width: 1280px), with responsive breakpoints down to tablet (768px)',
    mobile: 'Mobile-first layout (375px base), optimized for touch interactions and vertical scrolling',
    tablet: 'Tablet-optimized layout (768px - 1024px), with adaptive components for touch and keyboard',
    responsive: 'Fully responsive design from mobile (375px) to desktop (1440px) with fluid typography and adaptive layouts'
};

// --- State ---
let currentOutput = '';
let outputMode = 'stitch'; // 'stitch' or 'designmd'
let history = JSON.parse(localStorage.getItem('stitch-history') || '[]');
let selectedTone = 'formal'; // 'formal' | 'creative' | 'technical'

// --- Multi-Page State ---
let multiPageMode = false;
let pages = []; // Array of { id, name, pageType, description }
let masterDesignToken = null; // Stores design token string from Master (Page 1)
let activePageIndex = 0; // Currently active page tab in multi-page output

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    initToggles();
    initChips();
    initCheckboxes();
    initPresets();
    initThemePresets();
    initToneSelector();
    initPageTypeRecommender();
    initMultiPage();
    renderHistory();
    updateColorRecommendations();
    updatePromptScore();

    // btn-generate handles both single & multi mode (text/handler swapped by initMultiPage)
    document.getElementById('btn-generate').addEventListener('click', () => {
        if (multiPageMode) {
            generateAllPages();
        } else {
            generate();
        }
    });

    document.querySelectorAll('.output-tab').forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });
    document.getElementById('btn-copy').addEventListener('click', copyToClipboard);
    document.getElementById('btn-download').addEventListener('click', downloadFile);

    // Wire score updates
    document.querySelectorAll('select, textarea').forEach(el => {
        el.addEventListener('change', updatePromptScore);
        el.addEventListener('input', updatePromptScore);
    });
});

function initToggles() {
    document.querySelectorAll('.toggle-group').forEach(group => {
        group.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                group.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                updatePromptScore();
            });
        });
    });
}

function initChips() {
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('selected');
            if (chip.dataset.group === 'concept') {
                updateColorRecommendations();
            }
            updatePromptScore();
        });
    });
}

function initToneSelector() {
    document.querySelectorAll('.tone-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tone-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTone = btn.dataset.tone;
            updatePromptScore();
        });
    });
}

function initPageTypeRecommender() {
    const pageTypeEl = document.getElementById('page-type');
    if (pageTypeEl) {
        pageTypeEl.addEventListener('change', () => {
            updatePromptScore();
        });
    }
    const suggestBtn = document.getElementById('btn-suggest-components');
    if (suggestBtn) {
        suggestBtn.addEventListener('click', suggestComponents);
    }
}

function suggestComponents() {
    const pageType = document.getElementById('page-type').value;
    const recommended = PAGE_COMPONENT_RECOMMENDATIONS[pageType] || [];
    if (recommended.length === 0) return;

    document.querySelectorAll('.checkbox-item').forEach(item => {
        const isRecommended = recommended.includes(item.dataset.value);
        item.classList.toggle('checked', isRecommended);
    });

    showToast('🧩 Komponen direkomendasikan!');
    updatePromptScore();
}

function initCheckboxes() {
    document.querySelectorAll('.checkbox-item').forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('checked');
            updatePromptScore();
        });
    });
}

function initPresets() {
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyPreset(btn.dataset.preset);
        });
    });
}

function initThemePresets() {
    document.querySelectorAll('.theme-preset').forEach(preset => {
        preset.addEventListener('click', () => {
            document.querySelectorAll('.theme-preset').forEach(p => p.classList.remove('active'));
            preset.classList.add('active');
            const theme = THEME_COLORS[preset.dataset.theme];
            if (theme) {
                document.getElementById('color-primary').value = theme.primary;
                document.getElementById('color-secondary').value = theme.secondary;
                document.getElementById('color-accent').value = theme.accent;
            }
        });
    });
}

function applyPreset(presetKey) {
    const preset = PRESETS[presetKey];
    if (!preset) return;

    // Page type
    document.getElementById('page-type').value = preset.pageType;
    // Platform
    document.querySelectorAll('#platform-toggle .toggle-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.value === preset.platform);
    });
    // Industry
    document.getElementById('industry').value = preset.industry;
    // Framework
    document.getElementById('framework').value = preset.framework;
    // Typography
    document.getElementById('typography').value = preset.typography;
    // Theme
    const theme = THEME_COLORS[preset.themePreset];
    if (theme) {
        document.getElementById('color-primary').value = theme.primary;
        document.getElementById('color-secondary').value = theme.secondary;
        document.getElementById('color-accent').value = theme.accent;
        document.querySelectorAll('.theme-preset').forEach(p => {
            p.classList.toggle('active', p.dataset.theme === preset.themePreset);
        });
    }
    // Concepts
    document.querySelectorAll('.chip[data-group="concept"]').forEach(chip => {
        chip.classList.toggle('selected', preset.concepts.includes(chip.dataset.value));
    });
    // Components
    document.querySelectorAll('.checkbox-item').forEach(item => {
        const val = item.dataset.value;
        const checked = preset.components.includes(val);
        item.classList.toggle('checked', checked);
    });
    // Description
    document.getElementById('extra-desc').value = preset.description;

    showToast('✨ Preset applied!');
    updateColorRecommendations();
    updatePromptScore();
}

// --- Gather Form Data ---
function getFormData() {
    const platform = document.querySelector('#platform-toggle .toggle-btn.active');
    const concepts = [...document.querySelectorAll('.chip[data-group="concept"].selected')].map(c => c.dataset.value);
    const components = [...document.querySelectorAll('.checkbox-item.checked')].map(c => c.dataset.value);

    return {
        pageType: document.getElementById('page-type').value,
        platform: platform ? platform.dataset.value : 'desktop',
        industry: document.getElementById('industry').value,
        framework: document.getElementById('framework').value,
        typography: document.getElementById('typography').value,
        colorPrimary: document.getElementById('color-primary').value,
        colorSecondary: document.getElementById('color-secondary').value,
        colorAccent: document.getElementById('color-accent').value,
        concepts,
        components,
        tone: selectedTone,
        description: document.getElementById('extra-desc').value.trim()
    };
}

// --- Generate ---
function generate() {
    const data = getFormData();
    const stitchPrompt = buildStitchPrompt(data);
    const designMd = buildDesignMd(data);

    currentOutput = outputMode === 'stitch' ? stitchPrompt : designMd;

    // Store both
    document.getElementById('output-area').dataset.stitch = stitchPrompt;
    document.getElementById('output-area').dataset.designmd = designMd;

    renderOutput(currentOutput);
    addToHistory(data);
    showToast('🚀 Prompt generated!');
}

function buildStitchPrompt(data) {
    const lines = [];
    const tone = TONE_MODIFIERS[data.tone] || TONE_MODIFIERS['formal'];

    // Role
    const role = ROLE_MAP[data.industry] || ROLE_MAP['custom'];
    lines.push(`${tone.rolePrefix} ${role}.`);
    lines.push('');

    // Task
    const pageDesc = PAGE_DESCRIPTIONS[data.pageType] || 'Custom Page';
    lines.push(`${tone.instruction} a ${PLATFORM_SPECS[data.platform] ? data.platform : 'responsive'} ${pageDesc}${data.description ? ' — ' + data.description : ''}.`);
    lines.push('');

    // Visual Style
    lines.push('Visual Style & Design Language:');
    if (data.concepts.length > 0) {
        data.concepts.forEach(c => {
            if (CONCEPT_DESCRIPTORS[c]) lines.push(`- ${CONCEPT_DESCRIPTORS[c]}`);
        });
    }
    const typo = TYPO_MAP[data.typography] || TYPO_MAP['sans-modern'];
    lines.push(`- ${typo.desc}: ${typo.heading} for headings, ${typo.body} for body text`);
    lines.push(`- Rounded corners, subtle shadows, smooth transitions and micro-animations`);
    lines.push('');

    // Colors
    lines.push('Color Palette:');
    lines.push(`- Primary: ${data.colorPrimary}`);
    lines.push(`- Secondary: ${data.colorSecondary}`);
    lines.push(`- Accent: ${data.colorAccent}`);

    const isLight = isLightColor(data.colorPrimary);
    if (isLight) {
        lines.push('- Background: #ffffff (light mode)');
        lines.push('- Text: #1a1a2e');
    } else {
        lines.push('- Background: #0a0a12 (dark mode)');
        lines.push('- Surface: rgba(255, 255, 255, 0.05)');
        lines.push('- Text Primary: #f0f0f5');
        lines.push('- Text Secondary: #8a8a9a');
    }
    lines.push('');

    // Components
    if (data.components.length > 0) {
        lines.push('Layout & Components (top to bottom):');
        data.components.forEach((comp, i) => {
            const detail = COMPONENT_DETAILS[comp] || comp;
            lines.push(`${i + 1}. ${detail}`);
        });
        lines.push('');
    }

    // Constraints
    lines.push('Constraints:');
    lines.push(`- ${PLATFORM_SPECS[data.platform] || PLATFORM_SPECS['responsive']}`);
    lines.push('- Use smooth scroll animations and subtle hover transitions on interactive elements');
    lines.push('- Follow WCAG 2.1 AA contrast guidelines for accessibility');
    lines.push(`- Output as ${FRAMEWORK_MAP[data.framework] || 'clean HTML/CSS'}`);
    lines.push('');
    lines.push(tone.closing);

    return lines.join('\n');
}

function buildDesignMd(data) {
    const lines = [];
    const pageDesc = PAGE_DESCRIPTIONS[data.pageType] || 'Custom Page';
    const typo = TYPO_MAP[data.typography] || TYPO_MAP['sans-modern'];
    const isLight = isLightColor(data.colorPrimary);

    lines.push(`# Design System — ${pageDesc}`);
    lines.push('');
    lines.push('## Colors');
    lines.push(`- Primary: ${data.colorPrimary}`);
    lines.push(`- Secondary: ${data.colorSecondary}`);
    lines.push(`- Accent: ${data.colorAccent}`);

    if (isLight) {
        lines.push('- Background: #ffffff');
        lines.push('- Surface: #f8f9fa');
        lines.push('- Text Primary: #1a1a2e');
        lines.push('- Text Secondary: #636e72');
    } else {
        lines.push('- Background: #0a0a12');
        lines.push('- Surface: rgba(255, 255, 255, 0.05)');
        lines.push('- Text Primary: #f0f0f5');
        lines.push('- Text Secondary: #8a8a9a');
    }
    lines.push('');

    lines.push('## Typography');
    lines.push(`- Heading Font: ${typo.heading}`);
    lines.push(`- Body Font: ${typo.body}`);
    lines.push('- H1: 48px / 700 weight');
    lines.push('- H2: 36px / 600 weight');
    lines.push('- H3: 24px / 600 weight');
    lines.push('- Body: 16px / 400 weight');
    lines.push('- Small: 14px / 400 weight');
    lines.push('');

    lines.push('## Spacing');
    lines.push('- Section Padding: 80px vertical, 24px horizontal');
    lines.push('- Container Max Width: 1200px');
    lines.push('- Card Padding: 24px');
    lines.push('- Element Gap: 16px');
    lines.push('- Border Radius: 12px (cards), 8px (buttons), 20px (pills)');
    lines.push('');

    lines.push('## Effects');
    lines.push('- Card Shadow: 0 4px 24px rgba(0, 0, 0, 0.15)');

    if (data.concepts.includes('glassmorphism')) {
        lines.push('- Glassmorphism: backdrop-filter: blur(12px), background: rgba(255,255,255,0.06)');
    }

    lines.push(`- Gradient Primary: linear-gradient(135deg, ${data.colorPrimary}, ${data.colorSecondary})`);
    lines.push('- Transition: 0.25s ease for all interactive elements');
    lines.push('- Hover: translateY(-2px) + shadow increase');
    lines.push('');

    if (data.concepts.length > 0) {
        lines.push('## Design Concept');
        data.concepts.forEach(c => {
            if (CONCEPT_DESCRIPTORS[c]) lines.push(`- ${CONCEPT_DESCRIPTORS[c]}`);
        });
        lines.push('');
    }

    if (data.components.length > 0) {
        lines.push('## Components');
        data.components.forEach(comp => {
            const detail = COMPONENT_DETAILS[comp] || comp;
            lines.push(`- ${detail}`);
        });
        lines.push('');
    }

    lines.push('## Platform');
    lines.push(`- ${PLATFORM_SPECS[data.platform] || PLATFORM_SPECS['responsive']}`);
    lines.push(`- Framework: ${FRAMEWORK_MAP[data.framework] || 'HTML/CSS'}`);

    return lines.join('\n');
}

// --- Smart Color Recommendations ---
function updateColorRecommendations() {
    const panel = document.getElementById('color-recommendation-panel');
    if (!panel) return;

    const selectedConcepts = [...document.querySelectorAll('.chip[data-group="concept"].selected')].map(c => c.dataset.value);

    if (selectedConcepts.length === 0) {
        panel.innerHTML = '<p class="rec-empty">Pilih konsep desain untuk melihat rekomendasi palet warna</p>';
        return;
    }

    // Gather unique recommendations based on selected concepts
    const seen = new Set();
    const recommendations = [];
    selectedConcepts.forEach(concept => {
        const recs = CONCEPT_COLOR_RECOMMENDATIONS[concept] || [];
        recs.forEach(rec => {
            if (!seen.has(rec.key)) {
                seen.add(rec.key);
                recommendations.push({ ...rec, forConcept: concept });
            }
        });
    });

    const cards = recommendations.map(rec => `
    <div class="rec-palette-card" onclick="applyRecommendedPalette('${rec.key}')" title="Apply ${rec.label}">
      <div class="rec-swatches">
        ${rec.colors.map(c => `<span class="rec-swatch" style="background:${c}"></span>`).join('')}
      </div>
      <div class="rec-info">
        <span class="rec-label">${rec.label}</span>
        <span class="rec-desc">${rec.desc}</span>
      </div>
      <span class="rec-badge">✦</span>
    </div>
  `).join('');

    panel.innerHTML = `
    <div class="rec-header">
      <span class="rec-title">✦ Rekomendasi untuk <strong>${selectedConcepts.map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(', ')}</strong></span>
      <span class="rec-hint">Klik untuk apply</span>
    </div>
    <div class="rec-grid">${cards}</div>
  `;
}

function applyRecommendedPalette(themeKey) {
    const theme = THEME_COLORS[themeKey];
    if (!theme) return;
    document.getElementById('color-primary').value = theme.primary;
    document.getElementById('color-secondary').value = theme.secondary;
    document.getElementById('color-accent').value = theme.accent;

    // Highlight the matching preset if exists
    document.querySelectorAll('.theme-preset').forEach(p => {
        p.classList.toggle('active', p.dataset.theme === themeKey);
    });

    // Visual feedback on cards
    document.querySelectorAll('.rec-palette-card').forEach(card => {
        card.classList.remove('applied');
    });
    event.currentTarget.classList.add('applied');

    showToast(`🎨 Palet "${themeKey}" diterapkan!`);
}

// --- Prompt Quality Score ---
function updatePromptScore() {
    const scoreEl = document.getElementById('prompt-score-fill');
    const scoreLabelEl = document.getElementById('prompt-score-label');
    const scoreTextEl = document.getElementById('prompt-score-text');
    if (!scoreEl) return;

    let score = 0;
    const maxScore = 100;

    // Page type selected (not empty/custom) — 15pts
    const pageType = document.getElementById('page-type').value;
    if (pageType && pageType !== 'custom') score += 15;
    else if (pageType === 'custom') score += 8;

    // Industry — 10pts
    const industry = document.getElementById('industry').value;
    if (industry && industry !== 'custom') score += 10;
    else if (industry === 'custom') score += 5;

    // Platform selected — 10pts
    const platform = document.querySelector('#platform-toggle .toggle-btn.active');
    if (platform) score += 10;

    // Concept selected — 15pts (more concepts = more detail)
    const concepts = document.querySelectorAll('.chip[data-group="concept"].selected');
    if (concepts.length === 1) score += 10;
    else if (concepts.length >= 2) score += 15;

    // Components selected — 20pts
    const components = document.querySelectorAll('.checkbox-item.checked');
    if (components.length >= 5) score += 20;
    else if (components.length >= 3) score += 14;
    else if (components.length >= 1) score += 7;

    // Description filled — 15pts
    const desc = document.getElementById('extra-desc').value.trim();
    if (desc.length > 50) score += 15;
    else if (desc.length > 20) score += 10;
    else if (desc.length > 0) score += 5;

    // Framework — 10pts
    const framework = document.getElementById('framework').value;
    if (framework && framework !== 'html-css') score += 10;
    else if (framework === 'html-css') score += 7;

    // Tone selected (non-default) — 5pts
    if (selectedTone && selectedTone !== 'formal') score += 5;

    score = Math.min(score, maxScore);
    const pct = Math.round(score);

    scoreEl.style.width = pct + '%';

    let level, color;
    if (pct < 30) { level = 'Minimal'; color = '#e17055'; }
    else if (pct < 55) { level = 'Basic'; color = '#fdcb6e'; }
    else if (pct < 75) { level = 'Good'; color = '#00b894'; }
    else if (pct < 90) { level = 'Detailed'; color = '#6C5CE7'; }
    else { level = 'Excellent ✦'; color = '#fd79a8'; }

    scoreEl.style.background = `linear-gradient(90deg, ${color}, ${color}cc)`;
    scoreEl.style.boxShadow = `0 0 8px ${color}66`;
    if (scoreLabelEl) scoreLabelEl.textContent = level;
    if (scoreTextEl) scoreTextEl.textContent = pct + '%';
}

// --- Output Rendering ---
function renderOutput(text) {
    const area = document.getElementById('output-area');
    const emptyState = document.getElementById('empty-state');
    const outputText = document.getElementById('output-text');

    if (!text) {
        area.style.display = 'none';
        outputText.style.display = 'none';
        emptyState.style.display = 'flex';
        return;
    }

    emptyState.style.display = 'none';
    area.style.display = 'flex';
    outputText.style.display = 'block';
    document.getElementById('output-text').textContent = text;
    document.getElementById('char-count').textContent = `${text.length} chars`;
    document.getElementById('output-format').textContent = outputMode === 'stitch' ? 'STITCH PROMPT' : 'DESIGN.MD';
}

function switchTab(tab) {
    outputMode = tab;
    document.querySelectorAll('.output-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tab);
    });

    const area = document.getElementById('output-area');
    const stored = tab === 'stitch' ? area.dataset.stitch : area.dataset.designmd;
    if (stored) {
        currentOutput = stored;
        renderOutput(currentOutput);
    }
}

// --- Multi-Page Flow ---
function initMultiPage() {
    const toggleBtn = document.getElementById('btn-multipage-toggle');
    const addPageBtn = document.getElementById('btn-add-page');

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            multiPageMode = !multiPageMode;
            toggleBtn.classList.toggle('active', multiPageMode);
            const genBtn = document.getElementById('btn-generate');

            if (multiPageMode) {
                // Switch to multi-page view
                document.getElementById('view-single').style.display = 'none';
                document.getElementById('view-multi').style.display = 'block';
                genBtn.textContent = '⚡ Generate All Pages';
                genBtn.classList.add('btn-generate-all-mode');
                if (pages.length === 0) addPage();
                renderPagesManager();
            } else {
                // Switch back to single view
                document.getElementById('view-single').style.display = 'block';
                document.getElementById('view-multi').style.display = 'none';
                genBtn.textContent = '⚡ Generate Prompt';
                genBtn.classList.remove('btn-generate-all-mode');
                pages = [];
                masterDesignToken = null;
            }
        });
    }

    if (addPageBtn) {
        addPageBtn.addEventListener('click', () => {
            addPage();
            renderPagesManager();
        });
    }
}

function addPage() {
    const pageIndex = pages.length + 1;
    const defaultTypes = ['landing-page', 'dashboard', 'login', 'pricing', 'about'];
    pages.push({
        id: Date.now(),
        name: `Page ${pageIndex}`,
        pageType: defaultTypes[(pageIndex - 1) % defaultTypes.length],
        description: ''
    });
}

function renderPagesManager() {
    const list = document.getElementById('pages-list');
    if (!list) return;

    list.innerHTML = pages.map((page, idx) => {
        const isMaster = idx === 0;
        const pageTypeOptions = Object.entries(PAGE_DESCRIPTIONS).map(([val, label]) =>
            `<option value="${val}" ${page.pageType === val ? 'selected' : ''}>${label}</option>`
        ).join('');

        return `
        <div class="page-card ${isMaster ? 'page-card-master' : ''}" data-id="${page.id}">
          <div class="page-card-header">
            <div class="page-card-badge">${isMaster ? '⭐ Master' : `Page ${idx + 1}`}</div>
            <div class="page-card-actions">
              ${idx > 0 ? `<button class="page-card-delete" onclick="deletePage(${page.id})" title="Hapus halaman">✕</button>` : ''}
            </div>
          </div>
          <div class="page-card-body">
            <input class="page-name-input" type="text" value="${page.name}"
              placeholder="Nama halaman..."
              onchange="updatePageField(${page.id}, 'name', this.value)" />
            <select class="page-type-select" onchange="updatePageField(${page.id}, 'pageType', this.value)">
              ${pageTypeOptions}
            </select>
            <textarea class="page-desc-input" placeholder="Deskripsi halaman ini (opsional)..."
              onchange="updatePageField(${page.id}, 'description', this.value)">${page.description}</textarea>
          </div>
          ${isMaster ? '<div class="page-card-hint">Design system penuh akan digenerate dari halaman ini</div>' : '<div class="page-card-hint">Akan menggunakan design token yang sama dengan Master</div>'}
        </div>`;
    }).join('');
}

function updatePageField(id, field, value) {
    const page = pages.find(p => p.id === id);
    if (page) page[field] = value;
}

function deletePage(id) {
    if (pages.length <= 1) {
        showToast('⚠️ Minimal satu halaman diperlukan');
        return;
    }
    pages = pages.filter(p => p.id !== id);
    renderPagesManager();
    showToast('🗑️ Halaman dihapus');
}

function buildDesignTokenBlock(data) {
    const typo = TYPO_MAP[data.typography] || TYPO_MAP['sans-modern'];
    const isLight = isLightColor(data.colorPrimary);
    const lines = [];

    lines.push('=== DESIGN SYSTEM TOKEN (from Master Page) ===');
    lines.push('COLORS:');
    lines.push(`  Primary: ${data.colorPrimary}`);
    lines.push(`  Secondary: ${data.colorSecondary}`);
    lines.push(`  Accent: ${data.colorAccent}`);
    lines.push(`  Background: ${isLight ? '#ffffff' : '#0a0a12'}`);
    lines.push(`  Surface: ${isLight ? '#f8f9fa' : 'rgba(255,255,255,0.05)'}`);
    lines.push(`  Text Primary: ${isLight ? '#1a1a2e' : '#f0f0f5'}`);
    lines.push(`  Text Secondary: ${isLight ? '#636e72' : '#8a8a9a'}`);
    lines.push('TYPOGRAPHY:');
    lines.push(`  Heading: ${typo.heading}`);
    lines.push(`  Body: ${typo.body}`);
    lines.push(`  H1: 48px/700  H2: 36px/600  H3: 24px/600  Body: 16px/400`);
    lines.push('SPACING:');
    lines.push('  Section Padding: 80px vertical, 24px horizontal');
    lines.push('  Container Max Width: 1200px');
    lines.push('  Card Padding: 24px | Gap: 16px | Radius: 12px (cards), 8px (btns)');
    lines.push('EFFECTS:');
    lines.push(`  Gradient: linear-gradient(135deg, ${data.colorPrimary}, ${data.colorSecondary})`);
    lines.push('  Transition: 0.25s ease | Hover: translateY(-2px) + shadow increase');
    if (data.concepts.includes('glassmorphism')) {
        lines.push('  Glass: backdrop-filter: blur(12px), background: rgba(255,255,255,0.06)');
    }
    lines.push('FRAMEWORK:');
    lines.push(`  ${FRAMEWORK_MAP[data.framework] || 'HTML/CSS'}`);
    lines.push('=== END DESIGN SYSTEM TOKEN ===');

    return lines.join('\n');
}

function buildContinuationPrompt(pageData, masterData, pageIndex) {
    const tone = TONE_MODIFIERS[masterData.tone] || TONE_MODIFIERS['formal'];
    const role = ROLE_MAP[masterData.industry] || ROLE_MAP['custom'];
    const pageDesc = PAGE_DESCRIPTIONS[pageData.pageType] || 'Custom Page';
    const lines = [];

    lines.push(`${tone.rolePrefix} ${role}.`);
    lines.push('');
    lines.push(`You are designing Page ${pageIndex}: ${pageData.name || pageDesc}.`);
    lines.push(`${tone.instruction} a ${pageDesc}${pageData.description ? ' — ' + pageData.description : ''}.`);
    lines.push('');
    lines.push('IMPORTANT — Use the EXACT same design system as the Master Page below:');
    lines.push('');
    lines.push(masterDesignToken);
    lines.push('');

    const recommended = PAGE_COMPONENT_RECOMMENDATIONS[pageData.pageType] || ['navbar', 'hero', 'footer'];
    lines.push('Layout & Components (top to bottom):');
    recommended.forEach((comp, i) => {
        const detail = COMPONENT_DETAILS[comp] || comp;
        lines.push(`${i + 1}. ${detail}`);
    });
    lines.push('');

    lines.push('Constraints:');
    lines.push(`- ${PLATFORM_SPECS[masterData.platform] || PLATFORM_SPECS['responsive']}`);
    lines.push('- Maintain visual consistency with the Master Page design system above');
    lines.push('- Use smooth scroll animations and subtle hover transitions on interactive elements');
    lines.push('- Follow WCAG 2.1 AA contrast guidelines for accessibility');
    lines.push(`- Output as ${FRAMEWORK_MAP[masterData.framework] || 'clean HTML/CSS'}`);
    lines.push('');
    lines.push(tone.closing);

    return lines.join('\n');
}

function generateAllPages() {
    if (pages.length === 0) {
        showToast('⚠️ Tambahkan halaman terlebih dahulu');
        return;
    }

    const masterFormData = getFormData();
    // Override pageType & description from page 0 (Master)
    const masterPage = pages[0];
    masterFormData.pageType = masterPage.pageType;
    masterFormData.description = masterPage.description || masterFormData.description;

    // Build master prompt
    const masterPrompt = buildStitchPrompt(masterFormData);
    masterDesignToken = buildDesignTokenBlock(masterFormData);

    const results = [{ name: masterPage.name || 'Master Page', prompt: masterPrompt }];

    // Build continuation prompts for subsequent pages
    for (let i = 1; i < pages.length; i++) {
        const p = pages[i];
        const contPrompt = buildContinuationPrompt(p, masterFormData, i + 1);
        results.push({ name: p.name || `Page ${i + 1}`, prompt: contPrompt });
    }

    renderMultiPageOutput(results);
    addToHistory(masterFormData);
    showToast(`🚀 ${pages.length} halaman berhasil digenerate!`);
}

function renderMultiPageOutput(results) {
    const multiOutputEl = document.getElementById('multipage-output');
    const divider = document.getElementById('mp-output-divider');

    multiOutputEl.style.display = 'block';
    if (divider) divider.style.display = 'flex';
    activePageIndex = 0;

    const tabsHtml = results.map((r, i) =>
        `<button class="mp-tab ${i === 0 ? 'active' : ''}" data-index="${i}" onclick="switchMpTab(${i})">${i === 0 ? '⭐ ' : ''}${r.name}</button>`
    ).join('');

    const panelsHtml = results.map((r, i) => `
    <div class="mp-panel ${i === 0 ? 'active' : ''}" id="mp-panel-${i}">
      <div class="output-toolbar">
        <div class="output-toolbar-left">
          <span class="output-format-badge">${i === 0 ? 'MASTER PAGE' : `PAGE ${i + 1}`}</span>
          <span class="char-count">${r.prompt.length} chars</span>
        </div>
        <div class="output-toolbar-actions">
          <button class="btn-action" onclick="copyMpPanel(${i})">📋 Copy</button>
          <button class="btn-action" onclick="downloadMpPanel(${i}, '${r.name.replace(/'/g, '')}')" >💾 Download</button>
        </div>
      </div>
      <pre class="output-text" style="display:block">${escapeHtml(r.prompt)}</pre>
    </div>`).join('');

    multiOutputEl.innerHTML = `
    <div class="mp-tabs">${tabsHtml}</div>
    <div class="mp-panels">${panelsHtml}</div>
    <div class="mp-export-all">
      <button class="btn-export-all" onclick="downloadAllPages()">⬇️ Download Semua Halaman</button>
    </div>`;

    // Store results globally for download
    window._mpResults = results;

    // Scroll to output
    multiOutputEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function switchMpTab(index) {
    activePageIndex = index;
    document.querySelectorAll('.mp-tab').forEach((t, i) => t.classList.toggle('active', i === index));
    document.querySelectorAll('.mp-panel').forEach((p, i) => p.classList.toggle('active', i === index));
}

function copyMpPanel(index) {
    const results = window._mpResults || [];
    if (!results[index]) return;
    copyText(results[index].prompt);
}

function downloadMpPanel(index, name) {
    const results = window._mpResults || [];
    if (!results[index]) return;
    const blob = new Blob([results[index].prompt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name || 'page-' + (index + 1)}-stitch-prompt.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`💾 Downloaded: ${name}`);
}

function downloadAllPages() {
    const results = window._mpResults || [];
    if (results.length === 0) return;
    // Without JSZip, download each file sequentially with delay
    results.forEach((r, i) => {
        setTimeout(() => downloadMpPanel(i, r.name), i * 400);
    });
    showToast(`⬇️ Mendownload ${results.length} file...`);
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// --- Actions ---
function copyText(text) {
    if (!text) return;
    // Try modern API first (works on HTTPS / localhost)
    if (navigator.clipboard && location.protocol !== 'file:') {
        navigator.clipboard.writeText(text).then(() => {
            flashCopySuccess();
        }).catch(() => legacyCopy(text));
    } else {
        legacyCopy(text);
    }
}

function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
        document.execCommand('copy');
        flashCopySuccess();
    } catch {
        showToast('❌ Gagal menyalin, coba manual');
    }
    document.body.removeChild(ta);
}

function flashCopySuccess() {
    const btn = document.getElementById('btn-copy');
    if (btn) {
        btn.classList.add('copied');
        btn.innerHTML = '✓ Copied';
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = '📋 Copy';
        }, 2000);
    }
    showToast('✅ Prompt berhasil disalin!');
}

async function copyToClipboard() {
    if (!currentOutput) return;
    copyText(currentOutput);
}

function downloadFile() {
    if (!currentOutput) return;
    const ext = outputMode === 'designmd' ? 'DESIGN.md' : 'stitch-prompt.txt';
    const blob = new Blob([currentOutput], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ext;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 Downloaded!');
}

// --- History ---
function addToHistory(data) {
    const pageDesc = PAGE_DESCRIPTIONS[data.pageType] || 'Custom';
    const entry = {
        id: Date.now(),
        title: `${pageDesc} — ${data.platform}`,
        timestamp: new Date().toLocaleString('id-ID'),
        data
    };
    history.unshift(entry);
    if (history.length > 5) history = history.slice(0, 5);
    localStorage.setItem('stitch-history', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const container = document.getElementById('history-list');
    if (!container) return;

    if (history.length === 0) {
        container.innerHTML = '<p style="font-size:0.78rem;color:var(--text-muted);text-align:center;padding:16px;">No history yet</p>';
        return;
    }

    container.innerHTML = history.map(item => `
    <div class="history-item" onclick="loadHistory(${item.id})">
      <div class="history-item-info">
        <span class="history-item-title">${item.title}</span>
        <span class="history-item-meta">${item.timestamp}</span>
      </div>
      <button class="history-item-delete" onclick="event.stopPropagation();deleteHistory(${item.id})" title="Delete">✕</button>
    </div>
  `).join('');
}

function loadHistory(id) {
    const entry = history.find(h => h.id === id);
    if (!entry) return;

    const d = entry.data;
    document.getElementById('page-type').value = d.pageType;
    document.getElementById('industry').value = d.industry;
    document.getElementById('framework').value = d.framework;
    document.getElementById('typography').value = d.typography;
    document.getElementById('color-primary').value = d.colorPrimary;
    document.getElementById('color-secondary').value = d.colorSecondary;
    document.getElementById('color-accent').value = d.colorAccent;
    document.getElementById('extra-desc').value = d.description || '';

    document.querySelectorAll('#platform-toggle .toggle-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.value === d.platform);
    });
    document.querySelectorAll('.chip[data-group="concept"]').forEach(chip => {
        chip.classList.toggle('selected', d.concepts.includes(chip.dataset.value));
    });
    document.querySelectorAll('.checkbox-item').forEach(item => {
        const checked = d.components.includes(item.dataset.value);
        item.classList.toggle('checked', checked);
    });

    generate();
    showToast('📂 Loaded from history');
}

function deleteHistory(id) {
    history = history.filter(h => h.id !== id);
    localStorage.setItem('stitch-history', JSON.stringify(history));
    renderHistory();
}

// --- Utilities ---
function isLightColor(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show', 'success');
    setTimeout(() => toast.classList.remove('show', 'success'), 2500);
}
