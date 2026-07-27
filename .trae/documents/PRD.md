## 1. Product Overview
A highly polished, premium React homepage demo for Your Credit Guy LLC.
- Serves as a high-end pitching tool focusing on building better credit, accessing capital, and booking consultations.
- Target value is to create a "$10k-feeling" website with smooth animations, corporate yet modern design (Amex/Stripe style), and a clear multi-step conversion funnel.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Visitor | None | View services, use multi-step assessment form, book consultation |

### 2.2 Feature Module
1. **Homepage**: Hero, Why Choose Us, How it Works, Services, Stats, About, Success Stories, Process, FAQ, Free Resource, Final CTA, Footer.
2. **Multi-step Lead Flow**: Form capture -> Redirect to MyScoreIQ -> Redirect to ScoreMachine -> Calendar Booking.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home page | Hero Section | Full-screen, floating gradient, trust badges, smooth entry animation |
| Home page | Why Choose Us | 3 tilt cards with hover effects and animated icons |
| Home page | How it Works | Big timeline showing the 3-step assessment process |
| Home page | Services | Large cards detailing credit and funding services |
| Home page | Stats | Animated numbers showing years, clients, funding, satisfaction |
| Home page | About | Large photo of Kenneth Jackson with bio |
| Home page | Success Stories | Auto-sliding testimonial carousel |
| Home page | Process | Checklist with left-aligned image |
| Home page | FAQ | Smooth accordion for common questions |
| Home page | Free Resource | Email capture for a free credit readiness guide |
| Home page | Final CTA | Huge blue section with primary/secondary buttons |
| Home page | Footer | Links, social icons, contact info |
| Lead Flow | Assessment Form | Lead capture (Name, Email, Phone, Service, Business Status, Revenue, State) |

## 3. Core Process
Visitor arrives -> Scrolls through services/proof -> Clicks "Get Started" -> Fills Lead Form -> Redirected to MyScoreIQ prompt -> Redirected to ScoreMachine prompt -> Books Consultation via Calendar.

```mermaid
flowchart TD
    A["Homepage Visitor"] --> B["Click 'Get Started'"]
    B --> C["Fill Lead Capture Form"]
    C --> D["View MyScoreIQ Step"]
    D --> E["View ScoreMachine Step"]
    E --> F["Book Consultation (Calendar)"]
```

## 4. User Interface Design
### 4.1 Design Style
- **Primary Color**: Blue (#0A4DFF)
- **Secondary Color**: White
- **Accent Color**: Black
- **Success Color**: Green (#14C871)
- **Typography**: Premium display font for headings, clean modern sans-serif for body text.
- **Buttons**: Magnetic with hover glow and ripple effect.
- **Style**: Corporate, trustworthy, modern (Amex/Stripe style), smooth and professional.
- **Animations**: Loader, smooth scroll (Lenis), page transition (Framer Motion), transparent-to-white navbar, lift/tilt cards, scroll reveals (fade up/left, scale, rotate), custom cursor, subtle parallax, floating gradient blurs, split text, animated Lottie icons.

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home page | Hero | Left-aligned huge text, buttons, right side photo, floating background gradient, small animated circles |
| Home page | Cards | Lift, tilt, shadow on hover |
| Home page | Stats | Animated counter (React CountUp) |
| Home page | Interactions | Custom cursor with click/hover animation, scroll progress bar |

### 4.3 Responsiveness
Desktop-first design, fully responsive and optimized for mobile devices, ensuring touch targets are appropriately sized and complex animations gracefully scale down on smaller screens.