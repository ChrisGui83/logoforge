# LogoForge Project Memory

## Overview
AI-powered logo maker that guides users through brand creation with conversational AI.

## Stack
- **Framework:** Next.js 16.1.6 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Animation:** Framer Motion
- **AI:** OpenAI GPT-4o-mini
- **TypeScript:** Strict mode

## Key Features Built
1. **AI Conversational Wizard** - Chat-style interface guiding users through logo creation
2. **Business Name Generator** - AI suggests creative business names
3. **Tagline Generator** - Creates catchy slogans based on brand personality
4. **Color Psychology AI** - Generates palettes based on industry/mood/audience
5. **Style Selector** - Modern, Classic, Playful, Bold, Elegant, Geometric

## API Routes
- `/api/ai/names` - Business name generation
- `/api/ai/taglines` - Tagline generation  
- `/api/ai/colors` - Color palette generation

## Directory Structure
```
logoforge/
├── src/
│   ├── app/
│   │   ├── api/ai/         # AI endpoints
│   │   ├── page.tsx        # Landing + wizard
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/             # shadcn components
│   │   └── wizard/         # Chat wizard
│   ├── lib/ai/             # AI utilities
│   └── types/              # TypeScript types
```

## Pricing Model (Proposed)
- **Free:** AI wizard, 3 concepts, low-res preview
- **Pro ($29):** Unlimited concepts, high-res, SVG/PNG/PDF, brand kit
- **Business ($79):** Everything + versions, social kit, guidelines

## Still Needed
- [ ] Actual logo generation (SVG/image creation)
- [ ] User authentication
- [ ] Payment integration (Stripe)
- [ ] Logo customization editor
- [ ] Download system
- [ ] Database for saving designs

## URLs
- Local: http://localhost:3000
- Repo: (not yet created)
- Production: (not yet deployed)

## Notes
- Using gpt-4o-mini for cost efficiency
- All AI calls have fallbacks if API fails
- Dark theme with violet/indigo accent
