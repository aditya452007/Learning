# Site Map & Design Specification

> **Target Platform:** RGPV B.Tech Computer Science & Engineering (CSE) Educational Platform  
> **Target Audience:** B.Tech CSE Students (1st Year to 4th Year / Semesters 1 to 8)  
> **Brand Direction:** Friendly, Approachable, High-Trust, Playful Studio Aesthetic  
> **Reference Design:** [`Reference_design/`](file:///c:/Users/Hp/Learning/Reference_design) (`hero.png`, `courses.png`, `subjects.png`, `subjects1.png`, `font&color.png`)

---

## 1. Design System & Theme Tokens

### Color Palette (Extracted from [`font&color.png`](file:///c:/Users/Hp/Learning/Reference_design/font&color.png))

| Role | CSS Variable | Hex Code | Description & Usage |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--bg-base` | `#F7F7F5` | Soft off-white / light cream main page background |
| **Card Surface** | `--bg-surface` | `#FFFFFF` | Clean white surface for cards and container boxes |
| **Dark Surface** | `--bg-dark` | `#151313` | Deep Charcoal Black for active tabs, dark cards, and primary text |
| **Primary Accent CTA** | `--accent-orange` | `#FF5734` | Coral Orange for primary CTA buttons, highlighted heading text, and badges |
| **Secondary Accent** | `--accent-purple` | `#BE94F5` | Soft Pastel Lavender for subject card containers, "Online" badges, and stat blocks |
| **Tertiary Accent** | `--accent-yellow` | `#FCCC42` | Sun Yellow for ratings, highlight badges, and puzzle doodle illustrations |
| **Muted Text** | `--text-muted` | `#5A5A5A` | Medium neutral gray for body text, subtitles, and metadata |
| **Stroke & Border** | `--border-dark` | `#151313` | 1.5px to 2px solid charcoal border for cards, pills, and doodles |

### Typography Stack
- **Display Headings (`h1`, `h2`, `h3`)**: **`Kodchasan`** (Google Font)
  - `font-family: 'Kodchasan', sans-serif;`
  - `font-weight: 700;`
  - *Heading Highlight Pattern:* Wrap core keyword in a colored span: `<span className="text-[#FF5734]">course</span>`.
- **Body Text & Navigation**: **`Kodchasan`** / **`Plus Jakarta Sans`**
  - Weights: `400` (Regular), `500` (Medium), `600` (Semi-Bold)
- **Code & Subject Codes**: **`JetBrains Mono`**
  - Used for subject codes (e.g., `CS-301`, `CS-402`, `BT-201`).

### Surface Geometry & Border Radii

| Element Type | CSS Class | Radius Value | Border Style |
| :--- | :--- | :--- | :--- |
| **Pill Buttons & Tags** | `rounded-full` | `9999px` | Solid fill or `1.5px solid #151313` |
| **Cards & Bento Boxes** | `rounded-3xl` | `24px` | `1.5px solid #151313` or clean shadowless border |
| **Illustration Containers** | `rounded-2xl` | `20px` | Soft background fill (`#BE94F5`, `#FCCC42`, `#151313`) |

---

## 2. SVG Doodle & Path Animation Libraries

This project uses a hand-drawn doodle aesthetic (black stroke vector art with flat pastel fills). AI agents building components MUST reference these open-source libraries:

### Illustration & Character Art
1. **[Open Doodles](https://www.opendoodles.com/) (by Pablo Stanley)** *(MIT License)*
   - **Usage**: Hand-drawn black line art doodles (pencil rider, person reading, clapping hands, typing).
   - **Customization**: Change internal vector fill colors to `#BE94F5`, `#FCCC42`, and `#FF5734`.
2. **[Blush Design](https://blush.design/) (Open Doodles Set)**
   - **Usage**: Modular SVG doodles (swap poses, hair, objects, and educational accessories).
3. **[Storyset](https://storyset.com/) (Line Art & Hand-Drawn Filter)**
   - **Usage**: Technical SVGs (databases, computer networks, algorithms) matching the hand-drawn line style.

### Hand-Drawn Annotations & SVG Path Animations
1. **[Rough Notation](https://roughnotation.com/)**
   - **Usage**: Animated hand-drawn SVG highlights around text elements:
     - `circle` around "FREE Unit 1 Notes"
     - `highlight` over key subject names
     - `box` around CTA buttons
     - `underline` under display headings
2. **[Rough.js](https://roughjs.com/)**
   - **Usage**: Generates sketchy, hand-drawn SVG card borders, star ratings, and sketch dividers.
3. **[GSAP DrawSVG Plugin](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/) / Framer Motion (`pathLength`)**
   - **Usage**: Smoothly draws SVG doodle outlines stroke-by-stroke on page scroll or hover.

---

## 3. UI Component Architecture & Library Selection

As per [`DESIGN.md`](file:///c:/Users/Hp/Learning/DESIGN.md), use these curated component libraries:

| UI Pattern | Primary Library | Secondary Library | Implementation Guidance |
| :--- | :--- | :--- | :--- |
| **Base UI Primitives** | **[Astryx (Meta)](https://astryx.atmeta.com/)** | Shadcn UI | Dialogs, Modals, Accordions, Header Navbar, Tooltips |
| **Semester Tab Switcher** | **[Animata](https://animata.design/)** | Cult UI | Animated sliding pill indicator for Year 1 → 4 tabs |
| **Hero Bento Stat Cards** | **[Aceternity UI](https://ui.aceternity.com/)** | MagicUI | Bento grid cards with stats (`+40 Subjects`, `+120 Notes`, `5.0 ★`) |
| **PDF Notes Preview Modal** | **[COSS UI](https://coss.com/ui)** | Astryx Dialog | Slide-over drawer with 2-page sample viewer & watermark |
| **Icons** | **Lucide React** | - | `Download`, `Eye`, `PlayCircle`, `BookOpen`, `Star`, `Send`, `ChevronRight` |

---

## 4. Comprehensive Website Sitemap & Section Breakdown

```mermaid
flowchart TD
    Home["/ (Homepage)"]
    
    %% Navigation
    Home --> SemestersHub["/semesters (Year & Semester Navigator)"]
    Home --> SubjectsCatalog["/subjects (CSE Subject Library)"]
    Home --> NotesStore["/notes (Handwritten Notes Catalog)"]
    Home --> LecturesHub["/lectures (YouTube Video Series)"]
    Home --> AboutCreator["/about (Creator & Channel Story)"]
    Home --> TelegramLink["External: Telegram (@mahigoyal0610)"]

    %% Semesters
    SemestersHub --> Sem12["1st Year (Sem 1 & 2)"]
    SemestersHub --> Sem34["2nd Year (Sem 3 & 4 - Core CSE)"]
    SemestersHub --> Sem56["3rd Year (Sem 5 & 6 - Advanced CSE)"]
    SemestersHub --> Sem78["4th Year (Sem 7 & 8 - Electives)"]

    %% Subject Page
    Sem34 --> SubjectDetail["/subject/[subject-slug]"]
    
    %% Subject Detail Modules
    SubjectDetail --> Unit1Free["Unit 1: FREE Download & Previewer"]
    SubjectDetail --> Units25Locked["Units 2-5: Locked -> Buy via Telegram"]
    SubjectDetail --> YTEmbeds["Embedded YouTube Video Lectures"]
    SubjectDetail --> PYQSection["Important RGPV PYQs & Solutions"]

    %% Monetization Roadmap
    NotesStore -.-> Phase2Payment["Phase 2: Payment Gateway"]
    NotesStore -.-> Phase2Auth["Phase 2: Student Auth & Dashboard"]
```

---

### Detailed Page-by-Page Specifications

### Page 1: Homepage (`/`)

1. **Header / Navigation Bar**:
   - Brand Logo: **Learnify / RGPV Notes** (Bold rounded Kodchasan font + orange dot).
   - Nav Links: `Subjects ⌄`, `Courses ⌄`, `Degrees`, `For Business`.
   - CTAs: `Sign up` (Ghost pill button), `Login` / `Buy Notes` (Solid Coral Orange `#FF5734` pill).
2. **Hero Section** (Ref: [`hero.png`](file:///c:/Users/Hp/Learning/Reference_design/hero.png)):
   - **Headline**: "Find the right <span className="text-[#FF5734]">course</span> for you" or "Master RGPV CSE with <span className="text-[#FF5734]">handwritten notes</span>".
   - **Subheading**: "Personalized unit-wise handwritten notes & video lectures by an RGPV CSE topper."
   - **CTAs**: Primary solid orange pill (`Find course` / `Explore Notes`) + Secondary text link (`View YouTube Channel ↗`).
   - **Teacher / Student Trust Stack**: Overlapping circular avatars + `135+ Students active` yellow badge.
   - **Hero Doodle**: Open Doodles vector illustration (pencil rider with purple fill `#BE94F5` and yellow stars `#FCCC42`).
   - **Bento Stat Cards (Bottom Left)**:
     - Card 1: White background, purple tag `Education`, text `subjects +40`.
     - Card 2: Lavender background `#BE94F5`, yellow tag `Online`, text `courses +120`.
     - Card 3: Yellow background `#FCCC42`, rating `5.0 ★`, text `learner reviews +180k`.
3. **Semester & Subject Tab Switcher** (Ref: [`courses.png`](file:///c:/Users/Hp/Learning/Reference_design/courses.png)):
   - Section Title: "Take your <span className="text-[#FF5734]">knowledge</span> a degree further".
   - Filter Tabs: `1st Year (Sem 1-2)`, `2nd Year (Sem 3-4)` [Active dark `#151313`], `3rd Year (Sem 5-6)`, `4th Year (Sem 7-8)`.
   - Card Carousel / Grid: 4-column rounded cards with colored doodle containers, unit badge, title, and `More details` orange button.
4. **Interactive Feature Highlight Banner** (Ref: [`subjects.png`](file:///c:/Users/Hp/Learning/Reference_design/subjects.png)):
   - Warm Yellow Box `#FCCC42`: "Upgrade your skills with <span className="text-white">FREE Unit 1 Notes</span>".
   - Vector Art: Open Doodles puzzle illustration / hands doodle.
5. **Telegram Direct Buy Section**:
   - Banner explaining full subject bundle options via Telegram ([@mahigoyal0610](https://t.me/mahigoyal0610)).
6. **Footer**:
   - Quick Links by Semester, YouTube Channel Link, Telegram Link, Copyright & SEO text.

---

### Page 2: Subjects Catalog (`/subjects` & `/semesters`)

1. **Top Bar**: Search input with real-time filtering by subject name or subject code (`CS-301`, `CS-402`, etc.).
2. **Filter Pills**: Semester buttons (`Sem 1` to `Sem 8`).
3. **Subject Grid**:
   - Card Header: Category tag pill (`Computer Science`, `Core CSE`, `Mathematics`).
   - Illustration: Line art SVG with colored backdrop (`#BE94F5` or `#FCCC42`).
   - Details: Subject Title, RGPV Subject Code, Total Units (5 Units).
   - CTAs: `Free Unit 1 PDF` (Primary Orange) + `Watch Playlist` (Secondary Outline).

---

### Page 3: Subject Detail Page (`/subject/[subject-slug]`)

1. **Subject Banner**:
   - Subject Code & Title (e.g., `CS-301: Data Structures`).
   - Breadcrumbs: `Home` → `2nd Year (Sem 3)` → `Data Structures`.
2. **Unit 1 Breakdown (FREE TIER)**:
   - **Status Badge**: `FREE Unit 1 Handwritten Notes`.
   - **Actions**:
     - `Download Unit 1 PDF` button (Triggers direct browser download).
     - `Instant Preview` button (Opens COSS UI Modal with 2-page sample viewer).
3. **Units 2–5 Breakdown (LOCKED / TELEGRAM CTA TIER)**:
   - Locked Unit Cards with lock icon and blurred preview thumbnail.
   - **Telegram CTA Card**: *"Get complete Units 2, 3, 4 & 5 Handwritten Notes + PYQ Solutions instantly on Telegram"* with button leading to `https://t.me/mahigoyal0610`.
4. **Embedded Video Lectures Section**:
   - Accordion / Tabs corresponding to Units 1 to 5.
   - Embedded YouTube iFrames from the channel.
5. **RGPV Previous Year Questions (PYQs)**:
   - Downloadable PYQ PDF snippets and key exam topic highlights.

---

### Page 4: Notes Store & Pricing (`/notes`)

1. **Semester Bundles**:
   - **1st Year Bundle**: All Group A/B Subjects (Maths-I/II, Physics, Electrical, Mechanical).
   - **2nd Year CSE Bundle**: DS, DBMS, OS, Discrete Structure, COA.
   - **3rd Year CSE Bundle**: TOC, Compiler Design, Computer Networks, Software Engg.
2. **Pricing Cards**:
   - Single Subject Note: ₹X
   - Full Semester Bundle (5 Subjects): Discounted ₹Y
   - Purchase Trigger: Redirects directly to Telegram with pre-filled message (*"Hi, I want to purchase 3rd Sem CSE Notes Bundle"*).

---

### Page 5: Creator & YouTube Hub (`/about`)

1. **Creator Journey**: Personal story of the RGPV CSE student creator.
2. **YouTube Channel Integration**: Channel subscriber count, latest video embeds, and direct subscribe button.

---

### Page 6: SEO & System Infrastructure

1. **`sitemap.xml`**: Dynamically generates URLs for all semester pages and subject detail pages.
2. **`robots.txt`**: Optimized for search engine indexing.
3. **Dynamic Open Graph (OG) Images**: Automatically generates social preview cards for Telegram / WhatsApp sharing.

---

## 5. B.Tech CSE Curriculum Mapping (Semesters 1 to 8)

AI agents building subject pages should populate content using this RGPV CSE subject structure:

### 1st Year (Engineering Foundation - Sem 1 & 2)
- `BT-101`: Mathematics-I
- `BT-102`: Mathematics-II
- `BT-103`: Physics / Chemistry
- `BT-104`: Basic Computer Engineering
- `BT-105`: Basic Electrical & Electronics Engineering
- `BT-201`: Basic Mechanical Engineering

### 2nd Year (Core Computer Science - Sem 3 & 4)
- `CS-301`: Energy & Environmental Engineering
- `CS-302`: Discrete Structure
- `CS-303`: Data Structures (DS)
- `CS-304`: Digital Circuit & System (DCS)
- `CS-305`: Object Oriented Programming & Methodology (OOPs Java/C++)
- `CS-402`: Analysis & Design of Algorithms (ADA)
- `CS-403`: Operating Systems (OS)
- `CS-404`: Database Management Systems (DBMS)
- `CS-405`: Computer Organization & Architecture (COA)

### 3rd Year (Advanced CSE - Sem 5 & 6)
- `CS-501`: Theory of Computation (TOC)
- `CS-502`: Database Management Systems / Web Tech
- `CS-503`: Cyber Security & Laws
- `CS-601`: Compiler Design
- `CS-602`: Computer Networks (CN)
- `CS-603`: Software Engineering (SE)

### 4th Year (Electives & Specializations - Sem 7 & 8)
- `CS-701`: Cloud Computing
- `CS-702`: Machine Learning (ML) / Artificial Intelligence (AI)
- `CS-801`: Information Security
- `CS-802`: Big Data Analytics
