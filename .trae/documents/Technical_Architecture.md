## 1. Architecture Design
```mermaid
flowchart TD
    A["Frontend (React 19 + Vite)"] --> B["State Management (React Hooks)"]
    A --> C["Routing (React Router)"]
    A --> D["Animations (Framer Motion, GSAP, Lenis)"]
    A --> E["Form Validation (React Hook Form + Zod)"]
```

## 2. Technology Description
- **Frontend Framework**: React 19 + Vite + TypeScript
- **Styling**: Tailwind CSS, clsx, tailwind-merge
- **Animations & Scrolling**: Framer Motion, GSAP, Lenis (smooth scrolling), React Intersection Observer
- **UI Components & Icons**: Lucide React, Lottie React (animated icons), Swiper (carousels), React CountUp (stats)
- **Forms**: React Hook Form + Zod
- **SEO & Notifications**: React Helmet Async, Sonner
- **Initialization Tool**: vite-init

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| `/` | Main Home page showcasing services, about, testimonials |
| `/assessment` | Multi-step lead flow (Form -> MyScoreIQ -> ScoreMachine -> Calendar) |

## 4. API Definitions
N/A (Frontend demo focused, no backend integration required at this stage)

## 5. Server Architecture Diagram
N/A

## 6. Data Model
N/A