GHOTSO STYLE GUIDE
==================

This document defines the full visual design language for the ghotso.dev portfolio website.  
All visual aspects must follow these rules to stay consistent with the logo and brand identity.

------------------------------------------------------------
1. BRAND AESTHETIC
------------------------------------------------------------
The brand identity is:
- neon cyberpunk meets clean developer aesthetic
- dark background with glowing accents
- playful, friendly, tech-inspired (like the >_< emoticon in the logo)

Overall mood:
- digital, futuristic, but friendly
- no corporate stiffness
- glowy, soft, modern

------------------------------------------------------------
2. COLOR PALETTE
------------------------------------------------------------

PRIMARY BRAND COLORS
--------------------
ghotso-primary:   #C8FF3D   (neon yellow-green of the “g”)  
ghotso-accent:    #3EDCFF   (glowing blue of the emoticon face)

BACKGROUND COLORS
-----------------
ghotso-bg:            #030712  
ghotso-bg-secondary:  #0B1120  
ghotso-panel:         #111827  

TEXT COLORS
-----------
ghotso-text:        #E5E7EB  
ghotso-text-muted:  #9CA3AF  

UTILITY COLORS (optional)
-------------------------
success:  #4ADE80  
warning:  #FACC15  
danger:   #F87171  

------------------------------------------------------------
3. TYPOGRAPHY
------------------------------------------------------------
Font family:
- Inter (primary, `font-sans`)
- JetBrains Mono (`font-mono`) for code, entity IDs, eyebrows and small labels
- Both are self-hosted via next/font (lib/fonts.ts). Never load fonts from Google or other CDNs.
- fallback: system-ui / ui-monospace

Typography style:
- Titles: bold or extra-bold
- Body: regular
- Minimal letter spacing
- Clean, modern look
- Links or important actions may use a subtle neon underline/accent
- Headlines: tracking-tight, `text-balance`; one key phrase may use `.text-gradient` (lime → cyan)
- Section eyebrows: mono, uppercase, tracking-[0.2em], ghotso-accent

------------------------------------------------------------
4. RADIUS / SHAPES
------------------------------------------------------------
Rounded shapes match the softness of the logo:

- Cards: rounded-2xl
- Panels: rounded-3xl allowed
- Buttons: rounded-xl or rounded-lg
- Inputs (if ever added): rounded-lg

------------------------------------------------------------
5. SPACING & LAYOUT
------------------------------------------------------------
Container max-width: max-w-6xl (1152px); text-heavy sections max-w-3xl/4xl

Section spacing:
- Mobile: py-24
- Desktop: py-32

Interior spacing:
- Cards: p-6 to p-8
- Panels: p-8

------------------------------------------------------------
6. GLOW / NEON EFFECTS
------------------------------------------------------------
Inspired by the logo glow.

Primary glow:
shadow-glow-primary:
  0 0 8px rgba(200,255,61,0.5),
  0 0 24px rgba(200,255,61,0.15)

Accent glow:
shadow-glow-accent:
  0 0 8px rgba(62,220,255,0.5),
  0 0 24px rgba(62,220,255,0.15)

Usage:
- Hover glows on primary buttons
- Soft glow around the logo when displayed large
- Accent glow for interactive elements (links, badges)

Don’t overuse. Subtle wins.

------------------------------------------------------------
7. BUTTON STYLE
------------------------------------------------------------

PRIMARY BUTTON
--------------
Background: ghotso-primary  
Text: black (#000000)  
Hover:
- slight glow (shadow-glow-primary)
- slight scale: 1.02  
- smooth transition (150–200ms)

SECONDARY BUTTON
----------------
Border: 1px solid rgba(62,220,255,0.3)  
Text: ghotso-accent  
Hover:
- accent glow (shadow-glow-accent)

------------------------------------------------------------
8. NAVIGATION BAR
------------------------------------------------------------

Navbar:
- Fixed, floating "pill" (rounded-2xl) with side margins
- Transparent at the top; `.glass` + shadow once scrolled
- Logo left, section anchors in the middle (scroll spy with sliding background), language switcher / GitHub / Sponsor right
- Mobile: hamburger opens a glass panel below the pill

Language Switcher:
- Segmented control, mono uppercase (EN | DE)
- Active language: ghotso-primary on bg-white/10

------------------------------------------------------------
9. SURFACES & EFFECTS
------------------------------------------------------------
- `.glass`: border-white/10, bg-white/[0.03], backdrop-blur. The default card/panel surface.
- SpotlightCard (components/ui/SpotlightCard.tsx): glass card with a glow that follows the pointer.
- `.border-gradient-spin`: rotating conic lime/cyan border for a single hero element. Use once per page.
- `.bg-grid`: faint 48px grid with a radial fade, for hero/backgrounds.
- Aurora: large blurred lime/cyan blobs (`animate-aurora`) behind the hero.
- Motion: reveal on scroll via components/animations/FadeIn.tsx (framer-motion); `prefers-reduced-motion` is respected (MotionProvider + globals.css).
- No third-party embeds (iframes, badges, fonts); link out instead.

------------------------------------------------------------
10. TAILWIND CONFIG SNIPPET
------------------------------------------------------------
These values must be added to tailwind.config.js:

colors:
  'ghotso-primary': '#C8FF3D'
  'ghotso-accent': '#3EDCFF'
  'ghotso-bg': '#030712'
  'ghotso-bg-secondary': '#0B1120'
  'ghotso-panel': '#111827'
  'ghotso-text': '#E5E7EB'
  'ghotso-text-muted': '#9CA3AF'

boxShadow:
  'glow-primary': '0 0 8px rgba(200,255,61,0.5), 0 0 24px rgba(200,255,61,0.15)'
  'glow-accent': '0 0 8px rgba(62,220,255,0.5), 0 0 24px rgba(62,220,255,0.15)'

borderRadius:
  'xl': '1rem'
  '2xl': '1.5rem'
  '3xl': '2rem'

------------------------------------------------------------
END OF STYLE GUIDE
------------------------------------------------------------
