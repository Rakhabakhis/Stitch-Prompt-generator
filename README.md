# ⚡ Stitch Prompt Generator

> A powerful, context-aware prompt generator for **Google Stitch** — the AI-powered UI prototyping tool.  
> Generate highly optimized, section-level design prompts in seconds.

---

## 📖 Overview

**Stitch Prompt Generator** is a standalone web application (zero dependencies, pure HTML/CSS/JS) that helps designers and developers craft detailed, structured prompts for Google Stitch. Instead of writing vague instructions, this tool lets you configure every aspect of your UI — from page type and typography to individual section layouts — and auto-generates a professional, actionable prompt ready to be pasted into Stitch.

---

## ✨ Feature Highlights

### 🗂️ 11 Quick-Start Presets
One-click templates that instantly populate all configuration fields:

| Preset | Description |
|---|---|
| 🚀 SaaS Landing | Conversion-focused landing with glassmorphism |
| 🛒 E-commerce | Product listing with filters and shopping cart |
| 🎨 Portfolio | Creative showcase with smooth animations |
| 📊 Dashboard | Analytics dashboard with data visualization |
| 📱 Mobile App | Onboarding flow for Flutter/mobile |
| 👨‍💻 Dev Portfolio | Terminal-aesthetic developer showcase |
| 🎨 Designer Portfolio | Editorial layout with large imagery |
| 🏢 Company Profile | Professional company with team & mission |
| 👗 Fashion E-commerce | Luxurious editorial fashion layout |
| 📈 SaaS Dashboard | Glassmorphism analytics panels |
| 📰 Blog/Magazine | Reading-focused editorial with sidebar |

---

### 📄 Page Types (11 types)
Choose from the following page type contexts, each with its own curated set of available sections:

- **Landing Page** — Marketing & conversion-focused
- **Dashboard** — Admin & analytics panels
- **E-commerce** — Product listing & shopping
- **Portfolio** — Creative & developer showcases
- **Blog / Article** — Editorial & content-first
- **Login / Auth** — Authentication flows
- **Pricing** — Subscription & plan comparison
- **About** — Company profile & team
- **Contact** — Forms & location info
- **Mobile App** — Flutter/native mobile screens
- **Custom** — Free-form

---

### 🏢 Industry Context (8 types)
The tool adapts the AI's role and language based on the industry:

- Tech / SaaS
- E-commerce
- Healthcare
- Education
- Finance / Fintech
- Creative / Agency
- Food & Beverage
- Custom / Other

---

### 💻 Platform Targets (4 modes)
- 🖥 **Desktop** — Min 1280px, responsive down to tablet
- 📱 **Mobile** — 375px base, touch-optimized
- 📋 **Tablet** — 768–1024px, adaptive layout
- 🔄 **Responsive** — Full 375px–1440px fluid system

---

### ✨ Design Concepts (8 styles, multi-select)
Select one or more visual concepts. Each adds specific design language instructions to the prompt:

| Concept | Description |
|---|---|
| Minimalist | Clean whitespace, focused hierarchy |
| Glassmorphism | Frosted glass, backdrop blur, translucency |
| Neubrutalism | Bold borders, bright accents, raw geometry |
| Corporate | Structured, trustworthy, formal |
| Playful | Vibrant, rounded, friendly animations |
| Elegant | Refined typography, subtle gradients, luxury |
| Futuristic | Neon accents, dark backgrounds, sci-fi |
| Retro | Nostalgic palettes, textured, vintage |

**Smart Color Recommendations:** Selecting a concept automatically shows curated palette suggestions with one-click apply.

---

### 🎨 Theme Colors
#### 6 Built-in Theme Presets
| Theme | Colors |
|---|---|
| Midnight | Purple `#6C5CE7` + Teal `#00cec9` |
| Aurora | Green `#00b894` + Purple `#6C5CE7` |
| Sunset | Orange `#e17055` + Gold `#fdcb6e` |
| Ocean | Blue `#0984e3` + Teal `#00cec9` |
| Snow | Light/white mode |
| Forest | Deep green palette |

#### Custom Color Pickers
3 independent color pickers for **Primary**, **Secondary**, and **Accent** — with automatic dark/light mode detection based on the primary color luminance.

---

### 🧩 Context-Aware Page Sections (80+ sections)
The section list is **dynamically rendered** based on the selected Page Type. Each section can be individually toggled on/off. Sections that include grids/cards expose sub-configuration:

#### Sub-options per Grid Section:
| Field | Options |
|---|---|
| **Layout** | 2 Column, 3 Column, 4 Column, Masonry, Bento Grid, List View |
| **Card Style** | Flat, Elevated, Glass, Bordered, Image Top, Horizontal |
| **Hover Effect** | None, Lift, Zoom, Overlay, Glow |

**"Select All"** button — instantly enables all sections for the current page type.

#### Sample Sections by Page Type:
- **Landing Page:** Navbar, Hero, Social Proof, Features, How It Works, Pricing, Testimonials, FAQ, CTA Banner, Footer
- **Portfolio:** Hero/Intro, About Me, Skills, Experience, Education, Projects, Certifications, Contact, Footer
- **Dashboard:** Top Navbar, Sidebar Nav, KPI Cards, Chart Area, Data Table, Quick Actions, Notification Center
- **E-commerce:** Navbar, Hero Banner, Category Grid, Product Cards, Flash Sale, Product Detail, Reviews, Related Products, Footer
- **Blog:** Featured Post, Category Tabs, Article Grid, Blog Sidebar, Newsletter, Footer
- *(and more for Login, Pricing, About, Contact, Mobile App, Custom)*

---

### 🔧 Framework Support (7 frameworks)
The generated prompt instructs Stitch/AI to output code in the selected framework:

- HTML / CSS (Semantic HTML5, vanilla CSS)
- Tailwind CSS
- React (JSX + CSS Modules)
- Vue.js (Single-File Components)
- Angular (TypeScript)
- Flutter (Dart widgets)
- SwiftUI (iOS/macOS)

---

### 🔤 Typography System (14 pairings)
Curated Google Fonts pairings grouped by category:

| Category | Pairings |
|---|---|
| **Sans-serif** | Inter + System, Plus Jakarta Sans, DM Sans, Manrope, Poppins + Inter, Raleway + Nunito |
| **Display** | Outfit, Space Grotesk, Sora |
| **Serif** | Playfair Display + Georgia, Lora + Merriweather |
| **Mixed** | Outfit + Lora |
| **Monospace** | Space Mono, JetBrains Mono |

Each pairing includes font size scales (Compact / Normal / Display) with precise H1–H3, body, and small sizes injected into the prompt.

---

### 🎯 Enhanced Fields
Fine-tune the prompt with targeted context:

| Field | Description |
|---|---|
| **Target Audience** | Describes who the UI is designed for |
| **Primary CTA** | Defines the main call-to-action (e.g. "Sign Up", "Buy Now") |
| **Content Density** | Minimal / Balanced / Rich layout spacing |
| **Animation Level** | None / Subtle (hover+fade) / Moderate (scroll reveals) / Rich (parallax) |
| **Accessibility** | Standard / WCAG 2.1 AA / WCAG 2.1 AAA |

---

### 🎭 Prompt Instruction Tone (3 modes)
Controls the writing style of the generated prompt:

| Tone | Style |
|---|---|
| 📋 **Formal** | Professional & structured — "Please design..." |
| 🎨 **Creative** | Imaginative & expressive — "Create an imaginative..." |
| ⚙️ **Technical** | Precision & specifications — "Architect and implement..." |

---

### ⚡ Prompt Quality Score
A real-time progress bar (0–100%) that evaluates how detailed and complete your configuration is. Scoring factors:

| Factor | Points |
|---|---|
| Page Type | up to 10pts |
| Industry | 5pts |
| Platform | 5pts |
| Design Concept(s) | up to 10pts |
| Sections enabled | up to 20pts |
| Description length | up to 10pts |
| Framework | up to 5pts |
| Tone (non-default) | 5pts |
| Enhanced fields | up to 30pts |

**Quality Levels:** Minimal → Basic → Good → Detailed → **Excellent ✦**

---

### 📝 Dual Output Format
#### Stitch Prompt Tab
A fully structured, role-based prompt ready to paste into Google Stitch, including:
- AI role definition (adapted to industry)
- Task instruction with tone
- Visual style & design language
- Typography specification (fonts, sizes, weights, line height)
- Color palette (with auto dark/light mode detection)
- Section-by-section layout with rich details and sub-configs
- Platform constraints & accessibility requirements
- Framework output target

#### DESIGN.md Tab
A Markdown design specification document containing:
- Color system (Primary, Secondary, Accent, Background, Surface, Text)
- Typography scale (H1–H3, Body, Small with weights)
- Spacing guidelines (padding, container, card, border-radius)
- Effects (shadows, gradients, glassmorphism, transitions)
- Section specifications

---

### 📑 Multi-Page Flow
For multi-screen projects, switch to **Multi-Page Mode** to manage an entire project:

- **Page 1 = Master** — Generates a full design system including a `DESIGN SYSTEM TOKEN` block
- **Subsequent pages** — Automatically receive a "continuation prompt" that references the Master's exact design tokens, ensuring visual consistency across all screens
- Add unlimited pages, each with its own name, page type, and description
- Generates all prompts at once with the **"Generate All Pages"** button

---

### 📂 Prompt History
- Automatically saves up to **5 most recent** generations
- Stored in `localStorage` — persists across browser sessions
- Click any history entry to reload the full configuration
- One-click delete per entry

---

### 📋 Copy & Download
- **Copy** — Copies the current output to clipboard (with `execCommand` fallback for `file://` protocol)
- **Download** — Saves the output as:
  - `stitch-prompt.txt` (Stitch Prompt mode)
  - `DESIGN.md` (Design.md mode)
- Character count displayed in real-time

---

### 🌐 Bilingual UI (EN / ID)
Full bilingual support with a toggle in the header:

- **EN (English)** — Default language
- **ID (Bahasa Indonesia)** — Full translation of all UI labels, placeholders, section names, sub-option labels, tooltips, and panel titles

> **Note:** The AI prompt **output always remains in English** regardless of the selected UI language — ensuring maximum compatibility and accuracy with Google Stitch's AI.

---

## 🖥️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | Semantic HTML5 |
| Styling | Vanilla CSS (custom properties, glassmorphism, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | System fonts (no external CDN required) |
| Storage | Browser `localStorage` |
| Dependencies | **Zero** — no npm, no build step |

---

## 🚀 Getting Started

### Option 1: Open Directly
```bash
# Clone the repo
git clone https://github.com/Rakhabakhis/Stitch-Prompt-generator.git

# Open in browser
open index.html
```

### Option 2: Run with a Local Server (recommended)
```bash
# Using Python
python3 -m http.server 3000

# Then open
open http://localhost:3000
```

No build process, no npm install, no configuration needed.

---

## 📁 Project Structure

```
stitch-prompt-generator/
├── index.html      # App structure, form layout, output panels
├── style.css       # Full design system, animations, responsive layout
└── script.js       # All data constants, logic engines, event handlers
```

### Key Modules in `script.js`

| Constant / Function | Purpose |
|---|---|
| `UI_TRANSLATIONS` | Bilingual dictionary for all UI labels (EN/ID) |
| `SECTION_TRANSLATIONS` | Indonesian translations for section names |
| `PRESETS` | 11 quick-start preset configurations |
| `PAGE_SECTIONS` | Context-aware sections per page type (80+ sections) |
| `SECTION_SUB_OPTIONS` | Layout/CardStyle/Hover options for grid sections |
| `SECTION_PROMPT_DETAILS` | Rich prompt text for each individual section |
| `TONE_MODIFIERS` | Prompt writing style modifiers (Formal/Creative/Technical) |
| `TYPO_MAP` + `FONT_SIZE_SCALES` | Typography pairings with scale data |
| `THEME_COLORS` | 16 color palettes |
| `CONCEPT_COLOR_RECOMMENDATIONS` | Smart palette suggestions per design concept |
| `buildStitchPrompt()` | Main prompt generation engine |
| `buildDesignMd()` | DESIGN.md generation engine |
| `buildDesignTokenBlock()` | Design token extractor for Multi-Page |
| `buildContinuationPrompt()` | Continuation prompt builder for non-Master pages |
| `updatePromptScore()` | Real-time quality scoring engine |
| `updateUILanguage()` | Translation engine (data-i18n attribute processor) |
| `renderSections()` | Dynamic section accordion renderer |

---

## 💡 How to Use

1. **Pick a Preset** (optional) — Click any preset button to auto-fill all fields
2. **Select Page Type** — Choose what kind of page you're building
3. **Set Industry** — Context adapts the AI role in the prompt
4. **Choose Platform** — Desktop, Mobile, Tablet, or Responsive
5. **Pick Design Concepts** — Multi-select for mixed visual styles
6. **Apply a Color Palette** — Use presets, smart recommendations, or custom pickers
7. **Select Framework & Typography** — Target your tech stack and font pairing
8. **Configure Sections** — Toggle sections on/off; expand grid sections for layout sub-options
9. **Fill Enhanced Fields** — Add audience, CTA, density, animation, accessibility needs
10. **Choose Tone** — Formal, Creative, or Technical
11. **Add Description** — Any extra context to refine the prompt
12. **Click Generate** — Switch between Stitch Prompt and DESIGN.md tabs
13. **Copy or Download** — Paste into Google Stitch or save the file

---

## 🌟 Design Philosophy

- **Zero-dependency** — Runs entirely in the browser, no server or npm needed
- **English prompt output** — Even when the UI is in Indonesian, all generated prompts stay in English for maximum AI compatibility
- **Section-level fidelity** — Instead of vague "add a hero section", each section generates multiple lines of specific implementation details
- **Design token consistency** — Multi-Page mode ensures all pages share an identical design system
- **Real-time feedback** — Prompt Quality Score guides users to provide complete, effective configurations

---

## 📄 License

MIT License — Free to use, modify, and distribute.

---

*Built for designers and developers who want to get the most out of Google Stitch AI prototyping.*
