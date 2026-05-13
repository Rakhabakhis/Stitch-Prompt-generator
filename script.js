// ============================================
// Google Stitch Prompt Generator — Engine
// ============================================

let currentLang = 'en';

const UI_TRANSLATIONS = {
    en: {
        'app-title': 'Stitch Prompt Generator',
        'app-subtitle': 'Generate optimized prompts for Google Stitch',
        'panel-config': '⚙️ Configuration',
        'btn-multipage': '📑 Multi-Page Flow',
        'label-page-type': 'Page Type',
        'label-industry': 'Industry',
        'label-platform': 'Platform',
        'label-concept': 'Design Concept',
        'empty-palette': 'Select a design concept to see color palette recommendations',
        'label-theme': 'Theme Colors',
        'label-framework': 'Framework',
        'label-typography': 'Typography',
        'label-sections': 'Page Sections',
        'btn-select-all': '✦ Select All',
        'label-audience': 'Target Audience',
        'placeholder-audience': 'e.g. Startup founders, Designers, Students...',
        'label-cta': 'Primary CTA',
        'placeholder-cta': 'e.g. Sign Up, Buy Now, Contact...',
        'label-density': 'Content Density',
        'label-animation': 'Animation Level',
        'label-accessibility': 'Accessibility',
        'label-tone': 'Prompt Instruction Tone',
        'label-desc': 'Additional Description',
        'placeholder-desc': 'Describe specific details you want... (e.g. for a fintech startup, dark theme with subtle animations)',
        'label-score': '⚡ Prompt Quality',
        'btn-generate': '⚡ Generate Prompt',
        'panel-output': '📝 Output',
        'btn-copy': '📋 Copy',
        'btn-download': '💾 Download',
        'empty-state-title': 'No prompt yet',
        'empty-state-desc': 'Select configuration on the left panel, then click "Generate Prompt" to create a Google Stitch prompt',
        'panel-pages': '📑 Project Pages',
        'btn-add-page': '+ Add Page',
        'multipage-tip': '💡 <strong>Page 1 = Master</strong> — full design system will be generated. Subsequent pages will automatically use the same Design Token.',
        'panel-history': '📂 History',
        'btn-how-to-use': '📖 How to Use',
        'htu-title': 'How to Use Stitch Prompt Generator',
        'htu-step1': '<strong>Choose Flow:</strong> Use <em>Single-Page</em> for standalone screens, or click <em>Multi-Page Flow</em> to generate a master design system with consistent tokens across multiple connected pages.',
        'htu-step2': '<strong>Set Configuration:</strong> Start with a Preset, or manually select your Page Type, Industry, and Platform context.',
        'htu-step3': '<strong>Design System & Sections:</strong> Pick visual concepts, color themes, and typography. Then, fine-tune the exact Page Sections (Navbar, Hero, Grid Layouts, etc.) you want included.',
        'htu-step4': '<strong>Generate Prompt:</strong> Click Generate to build your structured, highly-detailed prompt. A high <em>Prompt Quality Score</em> yields the best AI results.',
        'htu-step5': '<strong>Paste into Stitch:</strong> Copy the generated prompt from the Output panel and paste it directly into Google Stitch!',
        'htu-close': 'Got it!'
    },
    id: {
        'app-title': 'Stitch Prompt Generator',
        'app-subtitle': 'Hasilkan prompt yang dioptimalkan untuk Google Stitch',
        'panel-config': '⚙️ Konfigurasi',
        'btn-multipage': '📑 Alur Multi-Halaman',
        'label-page-type': 'Jenis Halaman',
        'label-industry': 'Industri',
        'label-platform': 'Platform',
        'label-concept': 'Konsep Desain',
        'empty-palette': 'Pilih konsep desain untuk melihat rekomendasi palet warna',
        'label-theme': 'Tema Warna',
        'label-framework': 'Kerangka Kerja (Framework)',
        'label-typography': 'Tipografi',
        'label-sections': 'Bagian Halaman (Sections)',
        'btn-select-all': '✦ Pilih Semua',
        'label-audience': 'Target Audiens',
        'placeholder-audience': 'contoh: Pendiri startup, Desainer, Mahasiswa...',
        'label-cta': 'CTA Utama',
        'placeholder-cta': 'contoh: Daftar Sekarang, Beli, Kontak...',
        'label-density': 'Kepadatan Konten',
        'label-animation': 'Tingkat Animasi',
        'label-accessibility': 'Aksesibilitas',
        'label-tone': 'Gaya Instruksi Prompt',
        'label-desc': 'Deskripsi Tambahan',
        'placeholder-desc': 'Deskripsikan detail spesifik yang Anda inginkan... (contoh: untuk startup fintech, tema gelap dengan animasi halus)',
        'label-score': '⚡ Kualitas Prompt',
        'btn-generate': '⚡ Hasilkan Prompt',
        'panel-output': '📝 Keluaran',
        'btn-copy': '📋 Salin',
        'btn-download': '💾 Unduh',
        'empty-state-title': 'Belum ada prompt',
        'empty-state-desc': 'Pilih konfigurasi di panel kiri, lalu klik "Hasilkan Prompt" untuk membuat prompt Google Stitch',
        'panel-pages': '📑 Halaman Proyek',
        'btn-add-page': '+ Tambah Halaman',
        'multipage-tip': '💡 <strong>Halaman 1 = Master</strong> — sistem desain penuh akan dibuat. Halaman berikutnya akan otomatis menggunakan Token Desain yang sama.',
        'panel-history': '📂 Riwayat',
        'btn-how-to-use': '📖 Cara Pakai',
        'htu-title': 'Cara Menggunakan Stitch Prompt Generator',
        'htu-step1': '<strong>Pilih Mode:</strong> Gunakan <em>Single-Page</em> untuk satu layar, atau klik <em>Alur Multi-Halaman</em> untuk membuat sistem desain master yang konsisten untuk beberapa halaman yang saling terhubung.',
        'htu-step2': '<strong>Atur Konfigurasi:</strong> Mulai cepat dengan Preset, atau pilih Jenis Halaman, Industri, dan Platform secara manual.',
        'htu-step3': '<strong>Desain & Bagian:</strong> Pilih konsep visual, tema warna, dan tipografi. Lalu sesuaikan Bagian Halaman spesifik (Navigasi, Hero, Tata Letak Grid, dsb) yang Anda inginkan.',
        'htu-step4': '<strong>Hasilkan Prompt:</strong> Klik Hasilkan Prompt untuk membuat instruksi AI yang terstruktur dan detail. Pastikan <em>Kualitas Prompt</em> Anda tinggi untuk hasil terbaik.',
        'htu-step5': '<strong>Tempel ke Stitch:</strong> Salin prompt dari panel Keluaran dan tempelkan langsung ke Google Stitch!',
        'htu-close': 'Mengerti!'
    }
};

const SECTION_TRANSLATIONS = {
    'navbar': { label: 'Navigasi', desc: 'Logo + Menu + CTA' },
    'hero': { label: 'Bagian Hero', desc: 'Headline, sub-judul, CTA, visual' },
    'social-proof': { label: 'Social Proof', desc: 'Logo klien/mitra' },
    'features': { label: 'Fitur / Manfaat', desc: 'Grid fitur 3 kolom' },
    'how-it-works': { label: 'Cara Kerja', desc: 'Proses langkah bernomor' },
    'pricing': { label: 'Harga / Paket', desc: 'Kartu harga 3 tier' },
    'testimonials': { label: 'Testimoni', desc: 'Kartu kutipan pelanggan' },
    'faq': { label: 'Tanya Jawab (FAQ)', desc: 'Akordeon Q&A' },
    'cta-banner': { label: 'Banner CTA', desc: 'Background + headline + tombol' },
    'footer': { label: 'Footer', desc: 'Tautan, media sosial, hak cipta' },
    'hero-intro': { label: 'Perkenalan', desc: 'Nama, tagline, foto, CTA' },
    'about-me': { label: 'Tentang Saya', desc: 'Bio, foto, nilai-nilai' },
    'skills': { label: 'Keahlian', desc: 'Progress bar / grid ikon / tag' },
    'experience': { label: 'Pengalaman', desc: 'Perusahaan, peran, tahun' },
    'education': { label: 'Pendidikan', desc: 'Gelar, institusi, tahun' },
    'projects': { label: 'Proyek / Karya', desc: 'Grid kartu dengan filter' },
    'certifications': { label: 'Sertifikasi', desc: 'Badge & sertifikat' },
    'contact': { label: 'Kontak', desc: 'Formulir / tautan sosial' },
    'top-navbar': { label: 'Navigasi Atas', desc: 'Breadcrumb, notifikasi, profil' },
    'sidebar-nav': { label: 'Navigasi Samping', desc: 'Menu navigasi lipat' },
    'kpi-cards': { label: 'Kartu Ringkasan KPI', desc: 'Baris statistik (4 kartu)' },
    'chart-area': { label: 'Area Grafik', desc: 'Grafik garis/batang/pie' },
    'data-table': { label: 'Aktivitas / Tabel', desc: 'Tabel data dengan pagination' },
    'quick-actions': { label: 'Aksi Cepat', desc: 'Grid tombol aksi' },
    'notification-center': { label: 'Pusat Notifikasi', desc: 'Dropdown / panel notifikasi' },
    'hero-banner': { label: 'Banner Utama', desc: 'Slider banner promo' },
    'category-grid': { label: 'Grid Kategori', desc: 'Kartu kategori bergambar' },
    'product-cards': { label: 'Kartu Produk', desc: 'Grid produk dengan filter' },
    'flash-sale': { label: 'Flash Sale', desc: 'Hitung mundur + promo' },
    'product-detail': { label: 'Detail Produk', desc: 'Gambar, harga, varian' },
    'reviews': { label: 'Ulasan / Rating', desc: 'Rating bintang + ulasan' },
    'related-products': { label: 'Produk Terkait', desc: 'Kartu geser horizontal' },
    'featured-post': { label: 'Artikel Utama', desc: 'Artikel besar + ringkasan' },
    'category-tabs': { label: 'Tab Kategori', desc: 'Navigasi topik' },
    'article-grid': { label: 'Grid Artikel', desc: 'Kartu artikel (gambar, judul, tanggal)' },
    'blog-sidebar': { label: 'Sidebar Blog', desc: 'Pencarian, artikel populer' },
    'newsletter': { label: 'Buletin (Newsletter)', desc: 'Formulir berlangganan email' },
    'login-form': { label: 'Formulir Login', desc: 'Email, password, tombol masuk' },
    'register-form': { label: 'Formulir Daftar', desc: 'Buat akun, syarat & ketentuan' },
    'social-auth': { label: 'Login Sosial', desc: 'Login Google/Apple/Github' },
    'password-recovery': { label: 'Lupa Password', desc: 'Form reset kata sandi' },
    'auth-banner': { label: 'Banner Samping', desc: 'Gambar/ilustrasi split layout' },
    'pricing-tiers': { label: 'Paket Harga', desc: 'Kartu paket bulanan/tahunan' },
    'feature-comparison': { label: 'Perbandingan Fitur', desc: 'Tabel ceklis matriks' },
    'enterprise-cta': { label: 'Kontak Enterprise', desc: 'Tombol hubungi penjualan' },
    'mission': { label: 'Misi & Visi', desc: 'Pernyataan nilai perusahaan' },
    'team': { label: 'Tim Kami', desc: 'Profil anggota tim + foto' },
    'stats': { label: 'Statistik', desc: 'Angka pencapaian besar' },
    'contact-form': { label: 'Formulir Kontak', desc: 'Input nama, email, pesan' },
    'office-locations': { label: 'Lokasi Kantor', desc: 'Peta & alamat' },
    'status-bar': { label: 'Status Bar', desc: 'Baterai, sinyal, waktu (Mobile)' },
    'app-header': { label: 'Header Aplikasi', desc: 'Judul layar, kembali, opsi' },
    'feature-cards': { label: 'Kartu Fitur', desc: 'Grid fitur sentuh' },
    'content-list': { label: 'Daftar Konten', desc: 'Daftar vertikal (chat, item)' },
    'bottom-nav': { label: 'Navigasi Bawah', desc: 'Ikon menu utama (tab bar)' }
};

const PRESETS = {
    'saas-landing': {
        pageType: 'landing-page', platform: 'desktop', industry: 'tech-saas',
        concepts: ['minimalist', 'glassmorphism'], typography: 'inter-system',
        framework: 'html-css', themePreset: 'midnight',
        components: ['navbar', 'hero', 'features', 'pricing', 'cta', 'footer'],
        sections: { 'navbar': true, 'hero': true, 'social-proof': true, 'features': true, 'how-it-works': true, 'pricing': true, 'testimonials': true, 'faq': true, 'cta-banner': true, 'footer': true },
        description: 'Modern SaaS landing page with clear value proposition and conversion-focused layout'
    },
    'ecommerce-product': {
        pageType: 'e-commerce', platform: 'responsive', industry: 'e-commerce',
        concepts: ['elegant', 'minimalist'], typography: 'plus-jakarta',
        framework: 'html-css', themePreset: 'snow',
        components: ['navbar', 'hero', 'card-grid', 'sidebar', 'footer'],
        sections: { 'navbar': true, 'hero-banner': true, 'category-grid': true, 'product-cards': true, 'flash-sale': true, 'reviews': true, 'related-products': true, 'footer': true },
        description: 'E-commerce product listing with filters, product cards, and shopping cart integration'
    },
    'portfolio': {
        pageType: 'portfolio', platform: 'desktop', industry: 'creative',
        concepts: ['minimalist', 'futuristic'], typography: 'outfit-lora',
        framework: 'html-css', themePreset: 'aurora',
        components: ['navbar', 'hero', 'card-grid', 'cta', 'footer'],
        sections: { 'navbar': true, 'hero-intro': true, 'about-me': true, 'skills': true, 'experience': true, 'projects': true, 'contact': true, 'footer': true },
        description: 'Creative portfolio showcasing projects with smooth animations and bold typography'
    },
    'dashboard': {
        pageType: 'dashboard', platform: 'desktop', industry: 'tech-saas',
        concepts: ['corporate', 'minimalist'], typography: 'inter-system',
        framework: 'react', themePreset: 'midnight',
        components: ['navbar', 'sidebar', 'chart', 'card-grid', 'modal'],
        sections: { 'top-navbar': true, 'sidebar-nav': true, 'kpi-cards': true, 'chart-area': true, 'data-table': true, 'quick-actions': true, 'notification-center': true },
        description: 'Admin dashboard with data visualization, tables, and real-time analytics widgets'
    },
    'mobile-app': {
        pageType: 'mobile-app', platform: 'mobile', industry: 'tech-saas',
        concepts: ['playful', 'minimalist'], typography: 'poppins-inter',
        framework: 'flutter', themePreset: 'sunset',
        components: ['navbar', 'hero', 'card-grid', 'form', 'cta'],
        sections: { 'status-bar': true, 'app-header': true, 'hero': true, 'feature-cards': true, 'content-list': true, 'bottom-nav': true },
        description: 'Mobile app onboarding flow with engaging illustrations and smooth transitions'
    },
    'dev-portfolio': {
        pageType: 'portfolio', platform: 'desktop', industry: 'tech-saas',
        concepts: ['futuristic', 'minimalist'], typography: 'space-grotesk',
        framework: 'html-css', themePreset: 'cyberpunk',
        components: ['navbar', 'hero', 'card-grid', 'footer'],
        sections: { 'navbar': true, 'hero-intro': true, 'skills': true, 'experience': true, 'projects': true, 'certifications': true, 'contact': true, 'footer': true },
        description: 'Developer portfolio with terminal aesthetic, GitHub-style contributions, and tech stack showcase'
    },
    'designer-portfolio': {
        pageType: 'portfolio', platform: 'desktop', industry: 'creative',
        concepts: ['elegant', 'minimalist'], typography: 'outfit',
        framework: 'html-css', themePreset: 'rosegold',
        components: ['navbar', 'hero', 'card-grid', 'footer'],
        sections: { 'navbar': true, 'hero-intro': true, 'about-me': true, 'projects': true, 'testimonials': true, 'contact': true, 'footer': true },
        description: 'Designer portfolio with large image showcases, case studies, and elegant typography'
    },
    'company-profile': {
        pageType: 'about', platform: 'responsive', industry: 'custom',
        concepts: ['corporate', 'elegant'], typography: 'raleway-nunito',
        framework: 'html-css', themePreset: 'navy',
        components: ['navbar', 'hero', 'features', 'testimonials', 'footer'],
        sections: { 'navbar': true, 'hero': true, 'mission': true, 'team': true, 'stats': true, 'testimonials': true, 'footer': true },
        description: 'Professional company profile with team showcase, mission/vision, and achievement stats'
    },
    'fashion-ecommerce': {
        pageType: 'e-commerce', platform: 'responsive', industry: 'e-commerce',
        concepts: ['elegant', 'minimalist'], typography: 'playfair-georgia',
        framework: 'html-css', themePreset: 'cream',
        components: ['navbar', 'hero', 'card-grid', 'footer'],
        sections: { 'navbar': true, 'hero-banner': true, 'category-grid': true, 'product-cards': true, 'flash-sale': true, 'related-products': true, 'footer': true },
        description: 'Fashion e-commerce with editorial layout, large product photography, and luxurious feel'
    },
    'saas-dashboard': {
        pageType: 'dashboard', platform: 'desktop', industry: 'tech-saas',
        concepts: ['glassmorphism', 'minimalist'], typography: 'dm-sans',
        framework: 'react', themePreset: 'ocean',
        components: ['navbar', 'sidebar', 'chart', 'card-grid'],
        sections: { 'top-navbar': true, 'sidebar-nav': true, 'kpi-cards': true, 'chart-area': true, 'data-table': true, 'quick-actions': true },
        description: 'SaaS analytics dashboard with glass panels, real-time data, and interactive charts'
    },
    'blog-magazine': {
        pageType: 'blog', platform: 'responsive', industry: 'creative',
        concepts: ['elegant', 'minimalist'], typography: 'lora-merri',
        framework: 'html-css', themePreset: 'snow',
        components: ['navbar', 'hero', 'card-grid', 'footer'],
        sections: { 'navbar': true, 'featured-post': true, 'category-tabs': true, 'article-grid': true, 'blog-sidebar': true, 'newsletter': true, 'footer': true },
        description: 'Editorial blog/magazine with featured articles, category filtering, and reading-focused typography'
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

// Context-aware page sections per page type
const PAGE_SECTIONS = {
    'landing-page': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Logo + nav + CTA', hasGrid: false },
        { id: 'hero', label: 'Hero Section', icon: '🎯', desc: 'Headline, subtitle, CTA, visual', hasGrid: false },
        { id: 'social-proof', label: 'Social Proof / Logos', icon: '🏢', desc: 'Client/partner logos row', hasGrid: true },
        { id: 'features', label: 'Features / Benefits', icon: '✨', desc: '3-col grid of feature cards', hasGrid: true },
        { id: 'how-it-works', label: 'How It Works', icon: '🔢', desc: 'Numbered steps process', hasGrid: true },
        { id: 'pricing', label: 'Pricing', icon: '💰', desc: '3 tier pricing cards', hasGrid: true },
        { id: 'testimonials', label: 'Testimonials / Reviews', icon: '💬', desc: 'Customer quote cards', hasGrid: true },
        { id: 'faq', label: 'FAQ', icon: '❓', desc: 'Accordion Q&A', hasGrid: false },
        { id: 'cta-banner', label: 'CTA Banner', icon: '📢', desc: 'Gradient bg + headline + button', hasGrid: false },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Links, social, copyright', hasGrid: false }
    ],
    'portfolio': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Logo + nav + CTA', hasGrid: false },
        { id: 'hero-intro', label: 'Hero / Intro', icon: '👋', desc: 'Name, tagline, photo, CTA', hasGrid: false },
        { id: 'about-me', label: 'About Me', icon: '🙋', desc: 'Bio, photo, values', hasGrid: false },
        { id: 'skills', label: 'Skills', icon: '🛠️', desc: 'Progress bar / icon grid / tag cloud', hasGrid: true },
        { id: 'experience', label: 'Experience / Timeline', icon: '💼', desc: 'Company, role, year', hasGrid: false },
        { id: 'education', label: 'Education', icon: '🎓', desc: 'Degree, institution, year', hasGrid: false },
        { id: 'projects', label: 'Projects / Work', icon: '📂', desc: 'Card grid with filter category', hasGrid: true },
        { id: 'testimonials', label: 'Testimonials', icon: '💬', desc: 'Recommendations', hasGrid: true },
        { id: 'certifications', label: 'Certifications / Awards', icon: '🏆', desc: 'Badges & certificates', hasGrid: true },
        { id: 'contact', label: 'Contact', icon: '📩', desc: 'Form / social links', hasGrid: false },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Links, copyright', hasGrid: false }
    ],
    'dashboard': [
        { id: 'top-navbar', label: 'Top Navbar', icon: '🧭', desc: 'Breadcrumb, notif, avatar', hasGrid: false },
        { id: 'sidebar-nav', label: 'Sidebar Navigation', icon: '📋', desc: 'Collapsible nav menu', hasGrid: false },
        { id: 'kpi-cards', label: 'KPI Summary Cards', icon: '📊', desc: 'Stats row (4 cards)', hasGrid: true },
        { id: 'chart-area', label: 'Chart Area', icon: '📈', desc: 'Line/bar/pie charts', hasGrid: false },
        { id: 'data-table', label: 'Recent Activity / Table', icon: '📑', desc: 'Data table with pagination', hasGrid: false },
        { id: 'quick-actions', label: 'Quick Actions Panel', icon: '⚡', desc: 'Action buttons grid', hasGrid: true },
        { id: 'notification-center', label: 'Notification Center', icon: '🔔', desc: 'Notification dropdown/panel', hasGrid: false }
    ],
    'e-commerce': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Cart, search, user', hasGrid: false },
        { id: 'hero-banner', label: 'Hero / Banner', icon: '🎯', desc: 'Promo banner slider', hasGrid: false },
        { id: 'category-grid', label: 'Category Grid', icon: '🗂️', desc: 'Category cards with images', hasGrid: true },
        { id: 'product-cards', label: 'Product Cards Grid', icon: '🛍️', desc: 'Product grid with filter sidebar', hasGrid: true },
        { id: 'flash-sale', label: 'Flash Sale / Promo', icon: '⏰', desc: 'Countdown + promo banner', hasGrid: false },
        { id: 'product-detail', label: 'Product Detail', icon: '📦', desc: 'Image, price, variant, qty', hasGrid: false },
        { id: 'reviews', label: 'Reviews / Ratings', icon: '⭐', desc: 'Star rating + review cards', hasGrid: true },
        { id: 'related-products', label: 'Related Products', icon: '🔗', desc: 'Horizontal scroll cards', hasGrid: true },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Links, payment icons', hasGrid: false }
    ],
    'blog': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Logo + nav + search', hasGrid: false },
        { id: 'featured-post', label: 'Featured Post Hero', icon: '🌟', desc: 'Large featured article', hasGrid: false },
        { id: 'category-tabs', label: 'Category Filter Tabs', icon: '🏷️', desc: 'Pill-style category filter', hasGrid: false },
        { id: 'article-grid', label: 'Article Card Grid', icon: '📰', desc: 'Thumbnail, title, excerpt, meta', hasGrid: true },
        { id: 'blog-sidebar', label: 'Sidebar', icon: '📋', desc: 'Popular posts, tags, search', hasGrid: false },
        { id: 'article-detail', label: 'Article Detail View', icon: '📖', desc: 'Full content, TOC, share', hasGrid: false },
        { id: 'comments', label: 'Comments Section', icon: '💬', desc: 'Threaded comments', hasGrid: false },
        { id: 'newsletter', label: 'Newsletter CTA', icon: '📧', desc: 'Email signup form', hasGrid: false },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Links, copyright', hasGrid: false }
    ],
    'login': [
        { id: 'auth-form', label: 'Auth Form', icon: '🔐', desc: 'Login/register form', hasGrid: false },
        { id: 'social-auth', label: 'Social Auth', icon: '🔗', desc: 'Google/GitHub/etc buttons', hasGrid: false }
    ],
    'pricing': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Logo + nav', hasGrid: false },
        { id: 'pricing-header', label: 'Pricing Header', icon: '💰', desc: 'Title + toggle monthly/yearly', hasGrid: false },
        { id: 'pricing-cards', label: 'Pricing Cards', icon: '💳', desc: '3-tier cards with features', hasGrid: true },
        { id: 'comparison-table', label: 'Comparison Table', icon: '📊', desc: 'Feature comparison matrix', hasGrid: false },
        { id: 'faq', label: 'FAQ', icon: '❓', desc: 'Pricing FAQ accordion', hasGrid: false },
        { id: 'cta-banner', label: 'CTA Banner', icon: '📢', desc: 'Final conversion push', hasGrid: false },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Links, copyright', hasGrid: false }
    ],
    'about': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Logo + nav', hasGrid: false },
        { id: 'hero', label: 'Hero', icon: '🎯', desc: 'Company story headline', hasGrid: false },
        { id: 'mission', label: 'Mission & Vision', icon: '🎯', desc: 'Values cards', hasGrid: true },
        { id: 'team', label: 'Team', icon: '👥', desc: 'Team member cards', hasGrid: true },
        { id: 'stats', label: 'Stats / Milestones', icon: '📊', desc: 'Counter numbers', hasGrid: true },
        { id: 'testimonials', label: 'Testimonials', icon: '💬', desc: 'Client quotes', hasGrid: true },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Links, copyright', hasGrid: false }
    ],
    'contact': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Logo + nav', hasGrid: false },
        { id: 'contact-form', label: 'Contact Form', icon: '📝', desc: 'Name, email, message', hasGrid: false },
        { id: 'contact-info', label: 'Contact Info', icon: '📍', desc: 'Address, phone, map', hasGrid: false },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Links, copyright', hasGrid: false }
    ],
    'mobile-app': [
        { id: 'status-bar', label: 'Status Bar', icon: '📱', desc: 'Time, battery, signal', hasGrid: false },
        { id: 'app-header', label: 'App Header', icon: '🧭', desc: 'Title + actions', hasGrid: false },
        { id: 'hero', label: 'Hero / Onboarding', icon: '🎯', desc: 'Illustration + CTA', hasGrid: false },
        { id: 'feature-cards', label: 'Feature Cards', icon: '✨', desc: 'Swipeable cards', hasGrid: true },
        { id: 'content-list', label: 'Content List', icon: '📋', desc: 'Scrollable list items', hasGrid: false },
        { id: 'bottom-nav', label: 'Bottom Navigation', icon: '🧭', desc: 'Tab bar icons', hasGrid: false }
    ],
    'custom': [
        { id: 'navbar', label: 'Navbar', icon: '🧭', desc: 'Navigation bar', hasGrid: false },
        { id: 'hero', label: 'Hero Section', icon: '🎯', desc: 'Main hero area', hasGrid: false },
        { id: 'content', label: 'Content Area', icon: '📄', desc: 'Main content', hasGrid: true },
        { id: 'footer', label: 'Footer', icon: '🏁', desc: 'Footer area', hasGrid: false }
    ]
};

// Sub-configuration options for sections that have grids/cards
const SECTION_SUB_OPTIONS = {
    layout: [
        { value: '2-col', label: '2 Column', idLabel: '2 Kolom' },
        { value: '3-col', label: '3 Column', idLabel: '3 Kolom' },
        { value: '4-col', label: '4 Column', idLabel: '4 Kolom' },
        { value: 'masonry', label: 'Masonry', idLabel: 'Masonry' },
        { value: 'bento', label: 'Bento Grid', idLabel: 'Grid Bento' },
        { value: 'list', label: 'List View', idLabel: 'Daftar' }
    ],
    cardStyle: [
        { value: 'flat', label: 'Flat', idLabel: 'Datar' },
        { value: 'elevated', label: 'Elevated', idLabel: 'Terangkat' },
        { value: 'glass', label: 'Glass', idLabel: 'Kaca' },
        { value: 'bordered', label: 'Bordered', idLabel: 'Bergaris' },
        { value: 'image-top', label: 'Image Top', idLabel: 'Gambar Atas' },
        { value: 'horizontal', label: 'Horizontal', idLabel: 'Horizontal' }
    ],
    hoverEffect: [
        { value: 'none', label: 'None', idLabel: 'Tidak Ada' },
        { value: 'lift', label: 'Lift', idLabel: 'Angkat' },
        { value: 'zoom', label: 'Zoom', idLabel: 'Perbesar' },
        { value: 'overlay', label: 'Overlay', idLabel: 'Tumpang Tindih' },
        { value: 'glow', label: 'Glow', idLabel: 'Bercahaya' }
    ],
    imagePosition: [
        { value: 'top', label: 'Top', idLabel: 'Atas' },
        { value: 'left', label: 'Left', idLabel: 'Kiri' },
        { value: 'background', label: 'Background', idLabel: 'Latar' },
        { value: 'none', label: 'None', idLabel: 'Tidak Ada' }
    ],
    aspectRatio: [
        { value: 'auto', label: 'Auto', idLabel: 'Auto' },
        { value: 'square', label: 'Square (1:1)', idLabel: 'Persegi (1:1)' },
        { value: '4:3', label: '4:3', idLabel: '4:3' },
        { value: '16:9', label: '16:9', idLabel: '16:9' }
    ]
};

// Section-specific rich prompt descriptions
const SECTION_PROMPT_DETAILS = {
    // Landing Page
    'navbar': 'NAVIGATION BAR\n   - Logo on left, menu links center, primary CTA button on right\n   - Sticky on scroll with backdrop blur, subtle shadow on scroll\n   - Mobile: hamburger menu with slide-in drawer',
    'hero': 'HERO SECTION\n   - Large headline (H1, bold), supporting subheading (H2, lighter)\n   - Primary CTA button (filled) + secondary CTA (outlined)\n   - Hero image/illustration on right (or full-bg)\n   - Subtle floating animation on visual elements',
    'social-proof': 'SOCIAL PROOF / LOGOS\n   - "Trusted by" or "Used by" label\n   - Horizontal row of grayscale client/partner logos\n   - Auto-scroll marquee on smaller screens',
    'features': 'FEATURES / BENEFITS SECTION\n   - Section heading with subtle accent underline\n   - Icon + title + description per card\n   - Hover: icon color shift + slight lift',
    'how-it-works': 'HOW IT WORKS\n   - Numbered steps (1, 2, 3) with connecting line/arrow\n   - Each step: icon/illustration, title, brief description\n   - Alternating layout or horizontal timeline',
    'pricing': 'PRICING SECTION\n   - Monthly/yearly toggle switch\n   - 3 tier cards: Basic, Pro (highlighted), Enterprise\n   - Each: plan name, price, feature list with check marks, CTA button\n   - Recommended plan: larger, accent border, badge',
    'testimonials': 'TESTIMONIALS\n   - Customer quote in blockquote style\n   - Avatar circle, name, role/company\n   - Star rating (optional)\n   - Carousel/slider or grid layout',
    'faq': 'FAQ SECTION\n   - Accordion style Q&A\n   - Click to expand/collapse with smooth animation\n   - Plus/minus or chevron icon toggle',
    'cta-banner': 'CTA BANNER\n   - Gradient or accent-colored background\n   - Bold headline, supporting text, large CTA button\n   - Optional decorative shapes/patterns',
    'footer': 'FOOTER\n   - Multi-column links layout (Product, Company, Resources, Legal)\n   - Social media icon links\n   - Copyright text, newsletter signup (optional)',
    // Portfolio
    'hero-intro': 'HERO / INTRO\n   - Name (large H1), professional tagline\n   - Profile photo (circle or rounded)\n   - CTA buttons: "View Work" + "Contact Me"\n   - Subtle particle or gradient animation',
    'about-me': 'ABOUT ME\n   - Bio paragraph with personal photo\n   - Core values or interests as pill tags\n   - Professional summary with key highlights',
    'skills': 'SKILLS SECTION\n   - Section heading: "Skills & Technologies"\n   - Display as: progress bars / icon grid with labels / tag cloud\n   - Group by category (Frontend, Backend, Tools)',
    'experience': 'EXPERIENCE / TIMELINE\n   - Vertical timeline with alternating cards\n   - Each: company name, role, date range, brief description\n   - Timeline connector line with dots',
    'education': 'EDUCATION\n   - Cards or timeline entries\n   - Each: degree, institution, year, brief details',
    'projects': 'PROJECTS / WORK SECTION\n   - Section heading: "Featured Work" with subtle underline accent\n   - Category filter tabs (All, Web, Mobile, Design) — pill style\n   - Each project card: thumbnail, project title (H3, bold), tech stack tags (pill badges), brief description, hover → overlay with "View Project" CTA',
    'certifications': 'CERTIFICATIONS / AWARDS\n   - Badge/card display\n   - Each: certificate name, issuer, date, badge icon',
    'contact': 'CONTACT SECTION\n   - Contact form (name, email, message)\n   - Social media links (GitHub, LinkedIn, Twitter)\n   - Optional: email address, location',
    // Dashboard
    'top-navbar': 'TOP NAVBAR\n   - Breadcrumb navigation on left\n   - Search bar center\n   - Notifications bell (badge count), user avatar + dropdown on right',
    'sidebar-nav': 'SIDEBAR NAVIGATION\n   - Collapsible sidebar (icon-only when collapsed)\n   - Navigation items with icons + labels\n   - Active item highlighted, hover effects\n   - Logo/brand at top, settings/logout at bottom',
    'kpi-cards': 'KPI SUMMARY CARDS\n   - Row of 4 stat cards\n   - Each: metric label, large number, trend arrow (up/down), percentage change\n   - Subtle icon background, color-coded trends',
    'chart-area': 'CHART AREA\n   - Line/bar/pie charts with legend\n   - Date range filter (7d, 30d, 90d, 1y)\n   - Interactive tooltips on hover\n   - Clean grid lines, smooth animations',
    'data-table': 'DATA TABLE\n   - Table with sortable column headers\n   - Rows with alternating backgrounds\n   - Pagination controls\n   - Search/filter bar above table',
    'quick-actions': 'QUICK ACTIONS PANEL\n   - Grid of action buttons/cards\n   - Each: icon + label\n   - Hover: background color shift',
    'notification-center': 'NOTIFICATION CENTER\n   - Dropdown panel from bell icon\n   - List of notifications with timestamp\n   - Read/unread states, mark all read action',
    // E-Commerce
    'hero-banner': 'HERO / BANNER\n   - Full-width promotional banner slider\n   - Each slide: background image, headline, CTA button\n   - Auto-play with dot/arrow navigation',
    'category-grid': 'CATEGORY GRID\n   - Cards with category image/icon + name\n   - Hover: subtle zoom on image',
    'product-cards': 'PRODUCT CARDS GRID\n   - Product image, name, price, rating stars\n   - "Add to Cart" button or icon\n   - Wishlist heart icon, discount badge\n   - Filter sidebar: category, price range, rating',
    'flash-sale': 'FLASH SALE / PROMO\n   - Countdown timer (days:hours:mins:secs)\n   - Promo banner with gradient bg\n   - Featured sale products horizontal scroll',
    'product-detail': 'PRODUCT DETAIL\n   - Image gallery with thumbnails\n   - Product name, price (original + discounted), variant selector (color/size)\n   - Quantity selector, "Add to Cart" + "Buy Now" buttons\n   - Product description tabs (Details, Specs, Reviews)',
    'reviews': 'REVIEWS / RATINGS\n   - Overall rating summary (avg stars + count)\n   - Individual review cards: avatar, name, stars, comment, date\n   - Helpful vote buttons',
    'related-products': 'RELATED PRODUCTS\n   - Horizontal scrollable product cards\n   - "You might also like" heading',
    // Blog
    'featured-post': 'FEATURED POST HERO\n   - Large featured article with bg image\n   - Overlay: title, excerpt, author, date, read time\n   - CTA: "Read Article"',
    'category-tabs': 'CATEGORY FILTER TABS\n   - Horizontal scrollable pill buttons\n   - All, Technology, Design, Business, etc.\n   - Active tab highlighted',
    'article-grid': 'ARTICLE CARD GRID\n   - Thumbnail image (16:9), title (H3), excerpt (2 lines max)\n   - Meta: author avatar + name, date, read time\n   - Category tag badge',
    'blog-sidebar': 'SIDEBAR\n   - Search input\n   - Popular posts list (thumbnail + title)\n   - Tags cloud (pill badges)\n   - Newsletter signup mini-form',
    'article-detail': 'ARTICLE DETAIL VIEW\n   - Full article content with rich typography\n   - Table of contents (sticky sidebar)\n   - Share buttons (Twitter, LinkedIn, Copy link)\n   - Author bio card at bottom',
    'comments': 'COMMENTS SECTION\n   - Threaded/nested comments\n   - Each: avatar, name, timestamp, comment text\n   - Reply button, like/upvote',
    'newsletter': 'NEWSLETTER CTA\n   - "Subscribe to our newsletter" heading\n   - Email input + subscribe button\n   - Privacy note text',
    // Others
    'auth-form': 'AUTH FORM\n   - Centered card with logo\n   - Email + password inputs\n   - "Remember me" checkbox + "Forgot password" link\n   - Submit button, divider "or", social auth buttons',
    'social-auth': 'SOCIAL AUTH\n   - "Continue with Google/GitHub/Apple" buttons\n   - Brand-colored icons\n   - Divider line between form and social',
    'pricing-header': 'PRICING HEADER\n   - Page title: "Simple, transparent pricing"\n   - Monthly/Yearly toggle with savings badge',
    'pricing-cards': 'PRICING CARDS\n   - 3 tier cards side by side\n   - Recommended plan highlighted (border, badge, shadow)\n   - Each: plan name, price, features list, CTA',
    'comparison-table': 'COMPARISON TABLE\n   - Feature rows with check/cross per plan\n   - Sticky header with plan names\n   - Alternating row colors',
    'mission': 'MISSION & VISION\n   - Cards or split section\n   - Icon + heading + description per value\n   - Clean, inspiring layout',
    'team': 'TEAM SECTION\n   - Team member photo cards\n   - Name, role, social links\n   - Hover: slight zoom + social overlay',
    'stats': 'STATS / MILESTONES\n   - Large animated counter numbers\n   - Label below each (Users, Projects, Awards, etc.)\n   - Accent-colored icons',
    'contact-form': 'CONTACT FORM\n   - Full-width or split layout\n   - Name, email, subject, message fields\n   - Submit button with loading state',
    'contact-info': 'CONTACT INFO\n   - Address with map embed\n   - Phone, email, business hours\n   - Social media links',
    'status-bar': 'STATUS BAR\n   - Time, battery icon, signal strength\n   - Dark/light variant matching app theme',
    'app-header': 'APP HEADER\n   - Screen title centered or left-aligned\n   - Back arrow (if inner screen), action icons right',
    'feature-cards': 'FEATURE CARDS\n   - Horizontal swipeable cards\n   - Illustration + title + description\n   - Pagination dots below',
    'content-list': 'CONTENT LIST\n   - Scrollable vertical list\n   - Each item: thumbnail, title, subtitle, right chevron\n   - Pull-to-refresh indicator',
    'bottom-nav': 'BOTTOM NAVIGATION\n   - 4-5 tab icons with labels\n   - Active tab: filled icon + accent color\n   - Safe area padding for notch devices',
    'content': 'CONTENT AREA\n   - Main content section\n   - Flexible layout based on needs'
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
    'inter-system': { heading: 'Inter', body: 'system-ui, sans-serif', desc: 'Modern sans-serif — clean & readable', category: 'sans', scale: 'normal', weight: '700', lineHeight: '1.5' },
    'plus-jakarta': { heading: 'Plus Jakarta Sans', body: 'Inter', desc: 'Friendly geometric sans — warm & approachable', category: 'sans', scale: 'normal', weight: '700', lineHeight: '1.5' },
    'dm-sans': { heading: 'DM Sans', body: 'Inter', desc: 'Low-contrast geometric — calm & neutral', category: 'sans', scale: 'normal', weight: '700', lineHeight: '1.5' },
    'manrope': { heading: 'Manrope', body: 'system-ui, sans-serif', desc: 'Semi-rounded sans — modern & techy', category: 'sans', scale: 'normal', weight: '800', lineHeight: '1.4' },
    'outfit': { heading: 'Outfit', body: 'Inter', desc: 'Geometric display — bold & striking', category: 'sans', scale: 'display', weight: '800', lineHeight: '1.3' },
    'space-grotesk': { heading: 'Space Grotesk', body: 'Inter', desc: 'Monospace-inspired sans — techy & futuristic', category: 'sans', scale: 'display', weight: '700', lineHeight: '1.4' },
    'sora': { heading: 'Sora', body: 'Inter', desc: 'Geometric wide — spacious & premium', category: 'sans', scale: 'display', weight: '700', lineHeight: '1.4' },
    'playfair-georgia': { heading: 'Playfair Display', body: 'Georgia, serif', desc: 'Classic serif pairing — elegant & editorial', category: 'serif', scale: 'normal', weight: '700', lineHeight: '1.4' },
    'lora-merri': { heading: 'Lora', body: 'Merriweather, serif', desc: 'All-serif — classic & literary', category: 'serif', scale: 'normal', weight: '700', lineHeight: '1.6' },
    'outfit-lora': { heading: 'Outfit', body: 'Lora', desc: 'Sans headings + serif body — editorial contrast', category: 'mixed', scale: 'normal', weight: '700', lineHeight: '1.6' },
    'space-mono': { heading: 'Space Mono', body: 'JetBrains Mono', desc: 'Monospace — developer & terminal aesthetic', category: 'mono', scale: 'compact', weight: '700', lineHeight: '1.6' },
    'jetbrains-mono': { heading: 'JetBrains Mono', body: 'monospace', desc: 'Technical mono — code-focused & precise', category: 'mono', scale: 'compact', weight: '700', lineHeight: '1.6' },
    'raleway-nunito': { heading: 'Raleway', body: 'Nunito', desc: 'Elegant + friendly — balanced & versatile', category: 'sans', scale: 'normal', weight: '700', lineHeight: '1.5' },
    'poppins-inter': { heading: 'Poppins', body: 'Inter', desc: 'Geometric + neutral — popular & clean', category: 'sans', scale: 'normal', weight: '600', lineHeight: '1.5' }
};

const FONT_SIZE_SCALES = {
    compact: { h1: '36px', h2: '28px', h3: '22px', body: '14px', small: '12px' },
    normal: { h1: '48px', h2: '36px', h3: '24px', body: '16px', small: '14px' },
    display: { h1: '64px', h2: '42px', h3: '28px', body: '16px', small: '14px' }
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
let pages = []; // Array of { id, name, pageType, description, sections: {} }
let masterDesignToken = null;
let activePageIndex = 0; // For output tabs
let activeEditPageId = null; // Currently selected page ID in left panel

// --- Section State ---
let selectedSections = {};
let singlePageSections = {}; // Backup of single page sections when entering multi-page mode

// --- Enhanced Fields State ---
let enhancedFields = {
    targetAudience: '',
    primaryCTA: '',
    contentDensity: 'balanced',   // minimal | balanced | rich
    animationLevel: 'subtle',     // none | subtle | moderate | rich
    accessibility: 'standard'     // standard | aa | aaa
};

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
    initSections();
    initEnhancedFields();
    initHowToUse();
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

function initHowToUse() {
    // Option 1: Modal Logic
    const btnModal = document.getElementById('btn-how-to-use');
    const modal = document.getElementById('htu-modal');
    const btnClose = document.getElementById('btn-close-modal');
    const btnGotIt = document.getElementById('btn-modal-got-it');

    if (btnModal && modal) {
        btnModal.addEventListener('click', () => {
            modal.classList.add('active');
        });

        const closeModal = () => modal.classList.remove('active');

        if (btnClose) btnClose.addEventListener('click', closeModal);
        if (btnGotIt) btnGotIt.addEventListener('click', closeModal);

        // Close on clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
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
            renderSections(); // Re-render sections when page type changes
            updatePromptScore();
        });
    }
    const suggestBtn = document.getElementById('btn-suggest-components');
    if (suggestBtn) {
        suggestBtn.addEventListener('click', suggestSections);
    }
}

function suggestSections() {
    const pageType = document.getElementById('page-type').value;
    const sections = PAGE_SECTIONS[pageType] || [];
    // Enable all sections for this page type
    sections.forEach(sec => {
        if (!selectedSections[sec.id]) {
            selectedSections[sec.id] = { enabled: true, layout: '3-col', cardStyle: 'elevated', hover: 'lift', imagePos: 'top', aspect: 'auto' };
        } else {
            selectedSections[sec.id].enabled = true;
        }
    });
    renderSections();
    showToast('🧩 Semua section diaktifkan!');
    updatePromptScore();
}

function initSections() {
    const pageType = document.getElementById('page-type').value;
    const sections = PAGE_SECTIONS[pageType] || [];
    selectedSections = {};
    // Default: enable first 3 sections
    sections.forEach((sec, i) => {
        selectedSections[sec.id] = {
            enabled: i < 3,
            layout: '3-col',
            cardStyle: 'elevated',
            hover: 'lift',
            imagePos: 'top',
            aspect: 'auto'
        };
    });
    renderSections();
}

function initEnhancedFields() {
    // Wire up enhanced field inputs if they exist
    ['target-audience', 'primary-cta'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', (e) => {
                const key = id === 'target-audience' ? 'targetAudience' : 'primaryCTA';
                enhancedFields[key] = e.target.value;
                updatePromptScore();
            });
        }
    });
    ['content-density', 'animation-level', 'accessibility-level'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', (e) => {
                const keyMap = { 'content-density': 'contentDensity', 'animation-level': 'animationLevel', 'accessibility-level': 'accessibility' };
                enhancedFields[keyMap[id]] = e.target.value;
                updatePromptScore();
            });
        }
    });
}

function renderSections() {
    const container = document.getElementById('sections-container');
    if (!container) return;

    const pageType = document.getElementById('page-type').value;
    const sections = PAGE_SECTIONS[pageType] || [];

    // Reset sections that don't belong to current page type
    const validIds = new Set(sections.map(s => s.id));
    Object.keys(selectedSections).forEach(key => {
        if (!validIds.has(key)) delete selectedSections[key];
    });

    // Ensure all current page type sections have state
    sections.forEach((sec, i) => {
        if (!selectedSections[sec.id]) {
            selectedSections[sec.id] = {
                enabled: i < 3,
                layout: '3-col',
                cardStyle: 'elevated',
                hover: 'lift',
                imagePos: 'top',
                aspect: 'auto'
            };
        }
    });

    container.innerHTML = sections.map(sec => {
        const state = selectedSections[sec.id];
        const isEnabled = state && state.enabled;
        const hasSubOptions = sec.hasGrid && isEnabled;

        let secLabel = sec.label;
        let secDesc = sec.desc;
        if (currentLang === 'id' && SECTION_TRANSLATIONS[sec.id]) {
            secLabel = SECTION_TRANSLATIONS[sec.id].label;
            secDesc = SECTION_TRANSLATIONS[sec.id].desc;
        }

        let subOptionsHtml = '';
        if (hasSubOptions) {
            subOptionsHtml = `
            <div class="section-sub-options" id="sub-${sec.id}">
                <div class="sub-option-row">
                    <span class="sub-label">${currentLang === 'id' ? 'Tata Letak' : 'Layout'}</span>
                    <div class="sub-pills" data-section="${sec.id}" data-field="layout">
                        ${SECTION_SUB_OPTIONS.layout.map(opt =>
                `<button class="sub-pill ${state.layout === opt.value ? 'active' : ''}" data-value="${opt.value}">${currentLang === 'id' ? opt.idLabel || opt.label : opt.label}</button>`
            ).join('')}
                    </div>
                </div>
                <div class="sub-option-row">
                    <span class="sub-label">${currentLang === 'id' ? 'Gaya Kartu' : 'Card Style'}</span>
                    <div class="sub-pills" data-section="${sec.id}" data-field="cardStyle">
                        ${SECTION_SUB_OPTIONS.cardStyle.map(opt =>
                `<button class="sub-pill ${state.cardStyle === opt.value ? 'active' : ''}" data-value="${opt.value}">${currentLang === 'id' ? opt.idLabel || opt.label : opt.label}</button>`
            ).join('')}
                    </div>
                </div>
                <div class="sub-option-row">
                    <span class="sub-label">${currentLang === 'id' ? 'Efek Hover' : 'Hover'}</span>
                    <div class="sub-pills" data-section="${sec.id}" data-field="hover">
                        ${SECTION_SUB_OPTIONS.hoverEffect.map(opt =>
                `<button class="sub-pill ${state.hover === opt.value ? 'active' : ''}" data-value="${opt.value}">${currentLang === 'id' ? opt.idLabel || opt.label : opt.label}</button>`
            ).join('')}
                    </div>
                </div>
            </div>`;
        }

        return `
        <div class="section-item ${isEnabled ? 'enabled' : ''}" data-section-id="${sec.id}">
            <div class="section-header" onclick="toggleSection('${sec.id}')">
                <div class="section-check">
                    <span class="section-check-icon"></span>
                </div>
                <span class="section-icon">${sec.icon}</span>
                <div class="section-info">
                    <span class="section-name">${secLabel}</span>
                    <span class="section-desc">${secDesc}</span>
                </div>
                ${sec.hasGrid ? '<span class="section-expand-icon">▾</span>' : ''}
            </div>
            ${subOptionsHtml}
        </div>`;
    }).join('');

    // Attach sub-pill click handlers
    container.querySelectorAll('.sub-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
            e.stopPropagation();
            const pillGroup = pill.closest('.sub-pills');
            const sectionId = pillGroup.dataset.section;
            const field = pillGroup.dataset.field;
            const value = pill.dataset.value;

            // Update state
            if (selectedSections[sectionId]) {
                selectedSections[sectionId][field] = value;
            }

            // Update UI
            pillGroup.querySelectorAll('.sub-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            updatePromptScore();
        });
    });
}

function toggleSection(sectionId) {
    if (!selectedSections[sectionId]) {
        selectedSections[sectionId] = { enabled: true, layout: '3-col', cardStyle: 'elevated', hover: 'lift', imagePos: 'top', aspect: 'auto' };
    } else {
        selectedSections[sectionId].enabled = !selectedSections[sectionId].enabled;
    }
    renderSections();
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

    // Sections (new)
    if (preset.sections) {
        const pageSections = PAGE_SECTIONS[preset.pageType] || [];
        selectedSections = {};
        pageSections.forEach(sec => {
            selectedSections[sec.id] = {
                enabled: !!preset.sections[sec.id],
                layout: '3-col',
                cardStyle: 'elevated',
                hover: 'lift',
                imagePos: 'top',
                aspect: 'auto'
            };
        });
        renderSections();
    }

    showToast('✨ Preset applied!');
    updateColorRecommendations();
    updatePromptScore();
}

// --- Gather Form Data ---
function getFormData() {
    const platform = document.querySelector('#platform-toggle .toggle-btn.active');
    const concepts = [...document.querySelectorAll('.chip[data-group="concept"].selected')].map(c => c.dataset.value);
    const components = [...document.querySelectorAll('.checkbox-item.checked')].map(c => c.dataset.value);

    // Gather enabled sections with their sub-config
    const pageType = document.getElementById('page-type').value;
    const pageSections = PAGE_SECTIONS[pageType] || [];
    const enabledSections = pageSections
        .filter(sec => selectedSections[sec.id] && selectedSections[sec.id].enabled)
        .map(sec => ({
            ...sec,
            config: selectedSections[sec.id]
        }));

    return {
        pageType,
        platform: platform ? platform.dataset.value : 'desktop',
        industry: document.getElementById('industry').value,
        framework: document.getElementById('framework').value,
        typography: document.getElementById('typography').value,
        colorPrimary: document.getElementById('color-primary').value,
        colorSecondary: document.getElementById('color-secondary').value,
        colorAccent: document.getElementById('color-accent').value,
        concepts,
        components,
        sections: enabledSections,
        tone: selectedTone,
        description: document.getElementById('extra-desc').value.trim(),
        // Enhanced fields
        targetAudience: enhancedFields.targetAudience,
        primaryCTA: enhancedFields.primaryCTA,
        contentDensity: enhancedFields.contentDensity,
        animationLevel: enhancedFields.animationLevel,
        accessibility: enhancedFields.accessibility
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

    // Target Audience
    if (data.targetAudience) {
        lines.push(`Target audience: ${data.targetAudience}.`);
    }
    // Primary CTA
    if (data.primaryCTA) {
        lines.push(`Primary call-to-action: "${data.primaryCTA}".`);
    }
    lines.push('');

    // Visual Style
    lines.push('Visual Style & Design Language:');
    if (data.concepts.length > 0) {
        data.concepts.forEach(c => {
            if (CONCEPT_DESCRIPTORS[c]) lines.push(`- ${CONCEPT_DESCRIPTORS[c]}`);
        });
    }
    const typo = TYPO_MAP[data.typography] || Object.values(TYPO_MAP)[0];
    const scale = FONT_SIZE_SCALES[typo.scale] || FONT_SIZE_SCALES['normal'];
    lines.push(`- Typography: ${typo.heading} for headings (${typo.weight} weight), ${typo.body} for body text`);
    lines.push(`- Font Sizes: H1=${scale.h1}, H2=${scale.h2}, H3=${scale.h3}, Body=${scale.body}, Small=${scale.small}`);
    lines.push(`- Line Height: ${typo.lineHeight}`);

    // Content Density
    const densityMap = { minimal: 'Minimal layout with generous whitespace', balanced: 'Balanced content density with good spacing', rich: 'Information-rich layout with compact spacing' };
    lines.push(`- Content Density: ${densityMap[data.contentDensity] || densityMap.balanced}`);

    // Animation Level
    const animMap = { none: 'No animations', subtle: 'Subtle micro-animations (hover, fade-in)', moderate: 'Moderate animations (scroll reveals, transitions)', rich: 'Rich animations (parallax, complex transitions, loading states)' };
    lines.push(`- Animation: ${animMap[data.animationLevel] || animMap.subtle}`);

    lines.push('- Rounded corners, subtle shadows, smooth transitions');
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

    // Sections (context-aware, rich output)
    if (data.sections && data.sections.length > 0) {
        lines.push('Layout & Sections (top to bottom):');
        data.sections.forEach((sec, i) => {
            const promptDetail = SECTION_PROMPT_DETAILS[sec.id];
            if (promptDetail) {
                lines.push(`${i + 1}. ${promptDetail}`);
            } else {
                lines.push(`${i + 1}. ${sec.label.toUpperCase()}\n   - ${sec.desc}`);
            }

            // Add sub-config details for grid sections
            if (sec.hasGrid && sec.config) {
                const cfg = sec.config;
                const layoutLabel = SECTION_SUB_OPTIONS.layout.find(l => l.value === cfg.layout)?.label || cfg.layout;
                const cardLabel = SECTION_SUB_OPTIONS.cardStyle.find(c => c.value === cfg.cardStyle)?.label || cfg.cardStyle;
                const hoverLabel = SECTION_SUB_OPTIONS.hoverEffect.find(h => h.value === cfg.hover)?.label || cfg.hover;
                lines.push(`   - Grid: ${layoutLabel} responsive layout`);
                lines.push(`   - Card Style: ${cardLabel} cards`);
                if (cfg.hover !== 'none') {
                    lines.push(`   - Hover Effect: ${hoverLabel}`);
                }
            }
            lines.push('');
        });
    } else if (data.components.length > 0) {
        // Fallback to legacy components if no sections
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

    // Accessibility
    const accessMap = { standard: 'WCAG 2.1 AA', aa: 'WCAG 2.1 AA', aaa: 'WCAG 2.1 AAA' };
    lines.push(`- Follow ${accessMap[data.accessibility] || 'WCAG 2.1 AA'} contrast guidelines for accessibility`);

    lines.push(`- Output as ${FRAMEWORK_MAP[data.framework] || 'clean HTML/CSS'}`);
    lines.push('');
    lines.push(tone.closing);

    return lines.join('\n');
}

function buildDesignMd(data) {
    const lines = [];
    const pageDesc = PAGE_DESCRIPTIONS[data.pageType] || 'Custom Page';
    const typo = TYPO_MAP[data.typography] || Object.values(TYPO_MAP)[0];
    const scale = FONT_SIZE_SCALES[typo.scale] || FONT_SIZE_SCALES['normal'];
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
    lines.push(`- H1: ${scale.h1} / ${typo.weight} weight`);
    lines.push(`- H2: ${scale.h2} / 600 weight`);
    lines.push(`- H3: ${scale.h3} / 600 weight`);
    lines.push(`- Body: ${scale.body} / 400 weight`);
    lines.push(`- Small: ${scale.small} / 400 weight`);
    lines.push(`- Line Height: ${typo.lineHeight}`);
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

    // Sections (rich)
    if (data.sections && data.sections.length > 0) {
        lines.push('## Sections');
        data.sections.forEach(sec => {
            lines.push(`### ${sec.label}`);
            lines.push(`- ${sec.desc}`);
            if (sec.hasGrid && sec.config) {
                lines.push(`- Layout: ${sec.config.layout}`);
                lines.push(`- Card Style: ${sec.config.cardStyle}`);
                lines.push(`- Hover: ${sec.config.hover}`);
            }
            lines.push('');
        });
    } else if (data.components.length > 0) {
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

    // Page type selected (not empty/custom) — 10pts
    const pageType = document.getElementById('page-type').value;
    if (pageType && pageType !== 'custom') score += 10;
    else if (pageType === 'custom') score += 5;

    // Industry — 5pts
    const industry = document.getElementById('industry').value;
    if (industry && industry !== 'custom') score += 5;

    // Platform selected — 5pts
    const platform = document.querySelector('#platform-toggle .toggle-btn.active');
    if (platform) score += 5;

    // Concept selected — 10pts
    const concepts = document.querySelectorAll('.chip[data-group="concept"].selected');
    if (concepts.length === 1) score += 7;
    else if (concepts.length >= 2) score += 10;

    // Sections enabled — 20pts (replaces components score)
    const enabledSectionCount = Object.values(selectedSections).filter(s => s.enabled).length;
    if (enabledSectionCount >= 6) score += 20;
    else if (enabledSectionCount >= 4) score += 15;
    else if (enabledSectionCount >= 2) score += 10;
    else if (enabledSectionCount >= 1) score += 5;

    // Description filled — 10pts
    const desc = document.getElementById('extra-desc').value.trim();
    if (desc.length > 50) score += 10;
    else if (desc.length > 20) score += 7;
    else if (desc.length > 0) score += 3;

    // Framework — 5pts
    const framework = document.getElementById('framework').value;
    if (framework && framework !== 'html-css') score += 5;
    else if (framework === 'html-css') score += 3;

    // Tone selected (non-default) — 5pts
    if (selectedTone && selectedTone !== 'formal') score += 5;

    // Enhanced fields — up to 30pts total
    if (enhancedFields.targetAudience && enhancedFields.targetAudience.trim().length > 3) score += 8;
    if (enhancedFields.primaryCTA && enhancedFields.primaryCTA.trim().length > 2) score += 7;
    if (enhancedFields.contentDensity && enhancedFields.contentDensity !== 'balanced') score += 5;
    if (enhancedFields.animationLevel && enhancedFields.animationLevel !== 'subtle') score += 5;
    if (enhancedFields.accessibility && enhancedFields.accessibility !== 'standard') score += 5;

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
                
                // Backup single page sections
                singlePageSections = JSON.parse(JSON.stringify(selectedSections));
                
                if (pages.length === 0) addPage();
                
                // Set active to first page
                selectPage(pages[0].id);
            } else {
                // Switch back to single view
                document.getElementById('view-single').style.display = 'block';
                document.getElementById('view-multi').style.display = 'none';
                genBtn.textContent = '⚡ Generate Prompt';
                genBtn.classList.remove('btn-generate-all-mode');
                
                // Restore single page sections
                selectedSections = JSON.parse(JSON.stringify(singlePageSections));
                renderSections();
                
                // Remove disabling classes
                document.body.classList.remove('subpage-active');
                
                pages = [];
                masterDesignToken = null;
                activeEditPageId = null;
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
    const newPageType = defaultTypes[(pageIndex - 1) % defaultTypes.length];
    const newId = Date.now();
    
    // Copy the default sections for this page type
    const initialSections = {};
    if (PAGE_SECTIONS[newPageType]) {
        PAGE_SECTIONS[newPageType].forEach(sec => {
            initialSections[sec.id] = { enabled: true, layout: '2-col', cardStyle: 'flat', hover: 'none' };
        });
    }

    pages.push({
        id: newId,
        name: `Page ${pageIndex}`,
        pageType: newPageType,
        description: '',
        sections: initialSections
    });
    
    return newId;
}

function selectPage(id) {
    // Save current sections to previously active page
    if (activeEditPageId) {
        const prevPage = pages.find(p => p.id === activeEditPageId);
        if (prevPage) {
            prevPage.sections = JSON.parse(JSON.stringify(selectedSections));
        }
    }

    activeEditPageId = id;
    const targetPage = pages.find(p => p.id === id);
    if (!targetPage) return;

    // Load sections
    selectedSections = JSON.parse(JSON.stringify(targetPage.sections || {}));
    
    // Update left panel Page Type dropdown
    const pageTypeSelect = document.getElementById('page-type');
    if (pageTypeSelect && targetPage.pageType) {
        pageTypeSelect.value = targetPage.pageType;
    }
    
    renderSections();
    renderPagesManager();

    // Disable global settings if not master
    const isMaster = (pages[0].id === id);
    if (isMaster) {
        document.body.classList.remove('subpage-active');
    } else {
        document.body.classList.add('subpage-active');
    }

    // Switch the output tab to match the selected page if results exist
    if (window._mpResults && window._mpResults.length > 0) {
        const pageIndex = pages.findIndex(p => p.id === id);
        if (pageIndex !== -1 && document.getElementById(`mp-panel-${pageIndex}`)) {
            switchMpTab(pageIndex);
        }
    }
}

function renderPagesManager() {
    const list = document.getElementById('pages-list');
    if (!list) return;

    list.innerHTML = pages.map((page, idx) => {
        const isMaster = idx === 0;
        const isActive = page.id === activeEditPageId;
        const pageTypeOptions = Object.entries(PAGE_DESCRIPTIONS).map(([val, label]) =>
            `<option value="${val}" ${page.pageType === val ? 'selected' : ''}>${label}</option>`
        ).join('');

        return `
        <div class="page-card ${isMaster ? 'page-card-master' : ''} ${isActive ? 'active' : ''}" data-id="${page.id}" onclick="selectPage(${page.id})">
          <div class="page-card-header">
            <div class="page-card-badge">${isMaster ? '⭐ Master' : `Page ${idx + 1}`}</div>
            <div class="page-card-actions">
              ${idx > 0 ? `<button class="page-card-delete" onclick="event.stopPropagation(); deletePage(${page.id})" title="Hapus halaman">✕</button>` : ''}
            </div>
          </div>
          <div class="page-card-body" onclick="event.stopPropagation()">
            <input class="page-name-input" type="text" value="${page.name}"
              placeholder="Nama halaman..."
              onchange="updatePageField(${page.id}, 'name', this.value)" />
            <select class="page-type-select" onchange="updatePageField(${page.id}, 'pageType', this.value); if(activeEditPageId === ${page.id}) { document.getElementById('page-type').value = this.value; document.getElementById('page-type').dispatchEvent(new Event('change')); }">
              ${pageTypeOptions}
            </select>
            <textarea class="page-desc-input" placeholder="Deskripsi halaman ini (opsional)..."
              onchange="updatePageField(${page.id}, 'description', this.value)">${page.description}</textarea>
          </div>
          ${isMaster ? '<div class="page-card-hint">Design system penuh akan digenerate dari halaman ini</div>' : '<div class="page-card-hint">Akan menggunakan design token dari Master. Pilih Card ini untuk mengubah Sections-nya.</div>'}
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
    
    const isDeletingActive = (activeEditPageId === id);
    pages = pages.filter(p => p.id !== id);
    
    if (isDeletingActive) {
        selectPage(pages[0].id);
    } else {
        renderPagesManager();
    }
    
    showToast('🗑️ Halaman dihapus');
}

function buildDesignTokenBlock(data) {
    const typo = TYPO_MAP[data.typography] || Object.values(TYPO_MAP)[0];
    const scale = FONT_SIZE_SCALES[typo.scale] || FONT_SIZE_SCALES['normal'];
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
    lines.push(`  Heading: ${typo.heading} (${typo.weight} weight)`);
    lines.push(`  Body: ${typo.body}`);
    lines.push(`  H1: ${scale.h1}/${typo.weight}  H2: ${scale.h2}/600  H3: ${scale.h3}/600  Body: ${scale.body}/400`);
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

    lines.push('Layout & Components (top to bottom):');
    
    // Use the specific sections selected for this page, or fallback
    const sectionsObj = pageData.sections || {};
    const enabledSections = Object.keys(sectionsObj).filter(id => sectionsObj[id].enabled);
    
    if (enabledSections.length > 0) {
        enabledSections.forEach((secId, i) => {
            const detail = COMPONENT_DETAILS[secId] || secId;
            const prefs = sectionsObj[secId];
            const extra = [];
            if (prefs.layout && prefs.layout !== 'auto') extra.push(`${prefs.layout} layout`);
            if (prefs.cardStyle && prefs.cardStyle !== 'flat') extra.push(`${prefs.cardStyle} cards`);
            if (prefs.hover && prefs.hover !== 'none') extra.push(`${prefs.hover} hover effect`);
            const extraStr = extra.length > 0 ? ` (${extra.join(', ')})` : '';
            lines.push(`${i + 1}. ${detail}${extraStr}`);
        });
    } else {
        const recommended = PAGE_COMPONENT_RECOMMENDATIONS[pageData.pageType] || ['navbar', 'hero', 'footer'];
        recommended.forEach((comp, i) => {
            const detail = COMPONENT_DETAILS[comp] || comp;
            lines.push(`${i + 1}. ${detail}`);
        });
    }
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
    
    // Save current active page state before generating
    if (activeEditPageId) {
        const activePage = pages.find(p => p.id === activeEditPageId);
        if (activePage) {
            activePage.sections = JSON.parse(JSON.stringify(selectedSections));
        }
    }

    const masterFormData = getFormData();
    // Override pageType & description from page 0 (Master)
    const masterPage = pages[0];
    masterFormData.pageType = masterPage.pageType;
    masterFormData.description = masterPage.description || masterFormData.description;

    // Build master prompt using the Master page's sections
    const tempSelectedSections = JSON.parse(JSON.stringify(selectedSections));
    selectedSections = pages[0].sections || {};
    const masterPrompt = buildStitchPrompt(masterFormData);
    selectedSections = tempSelectedSections; // restore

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
    const pagesList = document.getElementById('pages-list');
    const multiOutputEl = document.getElementById('multipage-output');
    const divider = document.getElementById('mp-output-divider');

    if (pagesList) pagesList.style.display = 'grid';
    multiOutputEl.style.display = 'block';
    if (divider) divider.style.display = 'flex'; // Show divider between page list and output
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
}

function closeMultiPageOutput() {
    const pagesList = document.getElementById('pages-list');
    const multiOutputEl = document.getElementById('multipage-output');
    if (pagesList) pagesList.style.display = 'grid';
    if (multiOutputEl) multiOutputEl.style.display = 'none';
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
    a.download = `${name || 'page-' + (index + 1)}-stitch-prompt.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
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
    const ext = outputMode === 'designmd' ? 'DESIGN.md' : 'stitch-prompt.md';
    const blob = new Blob([currentOutput], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ext;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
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

// --- Translation Engine ---
function updateUILanguage() {
    const dict = UI_TRANSLATIONS[currentLang];
    if (!dict) return;

    // Update simple text nodes
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.innerHTML = dict[key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) {
            el.placeholder = dict[key];
        }
    });

    // Update active state of toggle buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    // Re-render sections since they contain translated text from PAGE_SECTIONS
    // (Note: we need to ensure renderSections uses currentLang if we translate PAGE_SECTIONS)
    renderSections();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        currentLang = e.target.dataset.lang;
        updateUILanguage();
    });
});

// Run once on load
document.addEventListener('DOMContentLoaded', () => {
    updateUILanguage();
});
