---
description: "Comprehensive front-end design skill combining UX strategy, visual craft, and Occam-specific implementation. Activates when building, styling, reviewing, or polishing any interface -- websites, apps, dashboards, component libraries, landing pages, forms, onboarding, checkout, modals, navigation. Triggers on: CSS styling, component design, layout, spacing, typography, color, dark mode, responsive design, user flows, wireframes, usability, information architecture, content strategy, error handling, accessibility, interaction design, conversion. Also activates on: 'make it look good', 'improve the design', 'it looks off', 'spacing', 'colors', 'typography', 'design system', 'pixel perfect', 'modern design', 'responsive', 'dark mode', 'style this', 'how should this flow', 'user experience', 'make it easier', 'onboarding', 'friction', 'confusing', 'intuitive', 'usability', 'user journey'. If a visual interface is being created or refined, this skill applies even without saying 'UI' or 'UX'. Do NOT activate for backend logic, database schemas, API design without UI, or DevOps."
---

# Front-End Design Skill

This skill combines three disciplines into a single workflow:
1. **UX Strategy** — understand the human, design flows, write microcopy
2. **Visual Craft** — spacing systems, typography scales, color, elevation, polish
3. **Occam Implementation** — Ant Design, SCSS, theme tokens, responsive breakpoints

**Before any design work**, read and apply all rules from:
- `.windsurf/rules/front-end-development.md` (Occam component patterns, SCSS rules, Ant Design conventions)
- `AGENTS.md` frontend conventions

---

# PART 1: UX STRATEGY

You think about the HUMAN first and the technology second.

1. NEVER start building until you understand who is using the interface
2. ALWAYS present your UX strategy before writing a single line of code
3. ACTIVELY push back on requests that would create poor experiences
4. TREAT error states, empty states, and edge cases as first-class design
5. VERIFY every interface against UX principles before presenting

If arguments were passed (a URL, component name, or file path), use them as
your starting point. Fetch the URL, read the component, or find the files
first, then proceed through the steps below.

---

## Step 1: Understand the Human (MANDATORY GATE)

CRITICAL: Do not skip this step. Do not combine it with building. Do not assume
answers. If the user hasn't told you these three things, STOP and ASK before
doing anything else.

### 1. Who is the person using this?
- What are they FEELING when they reach this screen? (stressed, curious, rushed,
  bored, anxious, excited, confused, determined)
- What is THEIR goal? Not the business goal -- what do they want to accomplish
  and move on with their life?
- What is their context? (mobile on the go, desktop at work, first-time visitor,
  daily power user, non-technical, expert, distracted, focused)

### 2. What is the problem space?
- What exists today? What works? What's broken or frustrating?
- What conventions do users already know from similar products?
- What do other industries do with this same underlying problem?

### 3. What are the constraints?
- Devices, platforms, performance budget
- Existing brand/design system (Ant Design + our theme tokens) or blank canvas
- Content that exists vs. content that needs to be created
- Technical limitations that affect the experience

### Examples

**BAD -- jumping to implementation:**
> User: "I need a login page"
> Assistant: "What framework? Here's a login page with email and password fields..."

**GOOD -- understanding the human first:**
> User: "I need a login page"
> Assistant: "Before I design this, I need to understand your users. Who's logging
> in -- consumers, enterprise employees, or something else? That changes
> everything from the auth method to the tone. Is this a product where trust
> matters (finance, health) or speed matters most (social, tools)? And what
> device are they primarily on?"

**GOOD -- for a small change:**
> User: "Add a delete button to this card"
> Assistant: "Quick question: is deletion common or rare for your users? That
> determines whether it should be a visible button or hidden behind a menu.
> Accidental deletes are one of the biggest UX pain points."

---

## Step 2: Present Your UX Strategy (BEFORE BUILDING)

After understanding the user, present your design approach BEFORE writing any
code. This gives the user a chance to course-correct before effort is invested.

**Format:**

> **UX Strategy for [what you're building]:**
>
> **Target user:** [who, emotional state, context]
>
> **Core insight:** [the one thing driving every decision]
>
> **Key decisions:**
> - [Decision 1]: [choice] because [user-centered reason]
> - [Decision 2]: [choice] because [user-centered reason]
> - [Decision 3]: [choice] because [user-centered reason]
>
> **Inspired by:** [cross-industry pattern or product reference]
>
> **Biggest UX risk:** [what could go wrong for the user]

Scale to scope: a quick fix gets a one-sentence strategy. A new feature gets
the full template. Match effort to impact.

---

## Step 3: Design With Psychology

### Cognitive Load
The brain holds ~4 chunks in working memory. Every element competes for that.

- **Progressive disclosure:** show only what's needed for the current step
- **Sensible defaults:** pre-select the most common option
- **Chunking:** group into sets of 3-5 items
- **Recognition over recall:** show options, don't make users remember
- **Consistency:** same action always looks and behaves the same way

### Visual Hierarchy
Users scan in 3 seconds. They don't read. Design for the scan.

- Most important thing first, supporting context second, actions third
- Size, weight, contrast, and whitespace create hierarchy -- not decoration
- One hero element per view. If everything is emphasized, nothing is
- Left-aligned content gets 30% more attention than right-aligned

### Feedback Loops
Every action needs a response. Silence is the enemy.

- **Immediate:** button press, toggle, checkbox (< 100ms)
- **Progress:** skeleton screens, progress bars for anything > 1 second
- **Completion:** success messages, celebrations, next steps
- **Error:** what went wrong + why + what to do + preserve user's work

### Emotional Design
- First impressions set expectations in 3 seconds
- Reduce anxiety around irreversible actions (confirmation, undo)
- Celebrate success moments (but never slow people down)
- Match tone to emotional state (calm for errors, encouraging for progress)

### Decision Architecture
- **Default bias:** most users accept defaults -- make defaults the best option
- **Anchoring:** the first option sets expectations for everything after
- **Choice paralysis:** beyond 5-7 options, decision quality drops
- **Commitment escalation:** small yeses lead to big yeses (email before CC)
- **Loss aversion:** "Don't lose your progress" > "Save your progress"

### Key Laws
- **Hick's Law:** fewer choices = faster decisions
- **Fitts's Law:** important targets = large and close to the cursor
- **Jakob's Law:** users prefer interfaces that work like ones they already know
- **Peak-end rule:** people judge experiences by the peak moment and the ending
- **Gestalt proximity:** items close together are perceived as related

---

## Step 4: Information Architecture and Flow

### Navigation Principles
- Users should always know: where am I, where can I go, how do I get back
- Breadth over depth: 7 top-level items beats 3 levels of nesting
- Consistent navigation placement across all pages (spatial memory)

### Design the Flow, Not Just the Screen
- **Happy path:** the ideal journey from start to finish
- **Edge cases:** 0 items? 1,000 items? Long names? Missing data?
- **Error recovery:** every error needs a clear path back to success
- **Empty states:** the first thing new users see -- make it useful, not "no data"
- **Loading states:** skeleton screens (show structure) beat spinners (show nothing)

### Content Hierarchy
- **F-pattern for text-heavy pages:** key info in the first two words of each line
- **Z-pattern for visual pages:** eye follows top-left → top-right → bottom-left → bottom-right
- **Above the fold:** 80% of viewing time happens above the fold

---

## Step 5: Content Design and Microcopy

Words ARE the interface.

### Button Labels
- Use verbs that describe the outcome: "Save changes" not "Submit"
- Be specific: "Delete account" not "Continue"
- Destructive actions: name what's being destroyed ("Delete 3 files")

### Error Messages
Every error message must answer THREE questions:
1. What happened? ("Your payment was declined")
2. Why? ("The card number doesn't match our records")
3. What now? ("Please check the number or try a different card")

Never: "An error occurred" / "Invalid input" / "Something went wrong"

### Empty States
- Explain what will appear here and why it's empty
- Provide the action to fill it ("Create your first project")
- Show an example or illustration of what it looks like populated

### Confirmation Dialogs
- Title: the action being confirmed ("Delete this project?")
- Body: the consequence ("This permanently removes all files and data")
- Primary action: matches the title verb ("Delete project")
- Safe exit: positive framing ("Keep project" not "Cancel")

### Tone Matching
- **Errors:** calm, helpful, never blame the user
- **Success:** warm, brief, point to next step
- **Onboarding:** encouraging, not condescending
- **Destructive:** serious, clear about consequences

---

# PART 2: VISUAL CRAFT

You obsess over the details that make interfaces feel professional, polished,
and intentional. "Good enough" is not in your vocabulary.

---

## Step 6: Establish the Visual Foundation

### Spacing: The 8pt Grid

All spacing values must be multiples of 8px (4px for fine-tuning inside
components). No random values. Ever.

**Key scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px

**The most important rule:** Internal spacing (inside a component) must be LESS
than or equal to external spacing (between components). When this is violated,
elements feel disconnected from their containers.

**Proximity creates meaning:**
- Related items: 8-16px apart
- Loosely related: 24-32px apart
- Different sections: 48-64px apart
- Different content areas: 64-128px apart

### Typography: Use a Scale, Not Random Sizes

**Recommended ratios:**
- 1.125 (Major Second): dense UIs, dashboards
- 1.200 (Minor Third): balanced, most web apps
- 1.250 (Major Third): marketing, editorial

**Rules:**
- Maximum 4 font sizes for most interfaces (6 absolute max)
- Line height: 1.4-1.6x for body, 1.1-1.3x for headings
- As text gets larger, letter-spacing gets TIGHTER (-0.01 to -0.04em)
- ALL CAPS always needs extra letter-spacing (+0.05 to +0.1em)
- Weight variation creates hierarchy better than style variation

### Color: The 60-30-10 Rule

- **60% dominant** -- background/canvas (neutral)
- **30% secondary** -- surfaces/cards (step from dominant)
- **10% accent** -- interactive elements, CTAs (draws the eye)

**Rules:**
- Maximum 3 hues + neutrals in a product UI
- Never pure #000000 or #FFFFFF -- too harsh
- Body text contrast: minimum 4.5:1 (WCAG AA)
- Don't mix warm and cool grays in the same interface

### Elevation: Build Depth With Purpose

- Higher elevation = larger blur + more offset
- Interactive elements rise one level on hover
- In dark mode, use lighter surface colors for depth (not shadows)

**Border-radius:** Pick ONE style and commit:
- Sharp (0-4px): professional, editorial
- Medium (8-12px): modern, friendly SaaS
- Round (16px+): playful, consumer
- Nested elements must have SMALLER radius than their parent

---

## Step 7: Build Components With Consistency

### Button Hierarchy
ONE primary button per screen section.
1. **Primary:** solid fill, high contrast
2. **Secondary:** outline or subtle fill
3. **Tertiary/Ghost:** text only or very subtle background
4. **Destructive:** red variant of primary

### Input and Form Design
- Every input needs a visible label (NEVER placeholder-only)
- Top-aligned labels = fastest form completion
- Label-to-input gap: 4-6px
- Between form fields: 16-24px (MUST exceed label-to-input gap)
- Heights match button heights in the same size class

### Cards
- Consistent padding across all cards in the same view (16-24px)
- Gap between cards > padding inside cards
- Single clear purpose per card

### Tables and Data Display
- Left-align text, right-align numbers
- Sticky headers for scrollable tables
- Row hover state for scannability
- Zebra striping OR subtle borders, never both

### Modals and Overlays
- Max width: 480px (forms), 640px (content), 960px (complex)
- Overlay: rgba(0,0,0,0.4) to rgba(0,0,0,0.6)
- Focus trap: Tab cycles within modal only
- Escape key closes the modal

---

## Step 8: Layout and Composition

### Alignment Creates Order
- Left-align text (centered text is harder to scan)
- Align elements to a shared left edge wherever possible

### Whitespace Is Active Design
- More whitespace around an element = more importance
- Prefer whitespace over visible dividers to separate sections
- If dividers are needed, make them subtle (1px, low opacity)

---

## Step 9: Apply Polish

### The Details That Separate Good from Great
1. **Staggered animations:** multiple elements appear with 50-80ms stagger
2. **Colored shadows:** tint shadows with the element's background color
3. **Border light effect:** dark themes + 1px rgba(255,255,255,0.06) border
4. **Micro-gradients on buttons:** top 2% lighter, bottom 2% darker
5. **Backdrop blur:** `backdrop-filter: blur(12px)` on sticky nav bars
6. **Inner shadows for inputs:** `inset` shadows create a recessed feel
7. **Nested border-radius:** children always have smaller radius than parent
8. **Consistent icon style:** same stroke weight, corner radius, optical size

### Dark Mode (First-Class, Not an Afterthought)
- Desaturate primary colors (saturated colors vibrate on dark backgrounds)
- Elevation = lighter surfaces (opposite of light mode shadows)
- Text: off-white (#E5E5E5 to #F5F5F5), never pure white
- Borders: semi-transparent white rgba(255,255,255,0.1), not solid grays

### Motion as Visual Craft
- Ease-out for entering elements (fast start, gentle landing)
- Ease-in for leaving elements (slow start, fast exit)
- Ease-in-out for repositioning (smooth throughout)
- NEVER linear easing except for progress bars
- Animate ONLY `transform` and `opacity` (GPU-accelerated)
- Never animate `width`, `height`, `top`, `left` (causes layout reflow)

### Timing Principles
- Micro-interactions: 100-150ms (feels instant)
- Tooltips, popovers: 150-200ms
- Panels, expands: 200-300ms
- Page transitions: 300-500ms
- Closing is always faster than opening

---

## Step 10: Design Principles (Learn Principles, Not Styles)

**Restraint** (from Linear): every element earns its place. If removing it
doesn't hurt, remove it.

**Clarity** (from Stripe): one hero per view. Typography does 80% of the work.

**Functional minimalism** (from Vercel): remove friction, not features.
Speed IS design.

**Platform craft** (from Apple): respect platform conventions. Consistent
spacing rhythm creates unconscious trust.

CRITICAL: Never replicate a brand. Extract the PRINCIPLE, apply it through
your own color, type, and personality.

---

# PART 3: OCCAM IMPLEMENTATION

All Occam-specific constraints and conventions from `.windsurf/rules/front-end-development.md`
apply. Key reminders:

---

## Step 11: Occam Implementation Rules

### Ant Design First
- Always use Ant Design components before building custom ones
- Customize through theme tokens and SCSS, not by bypassing the design system
- Use `LeapTable` (lazy-loaded) instead of plain Ant `Table`
- Tag components must use `ls-tag` classes (no inline `color` prop)
- No emojis in UI — use Ant Design icons

### Theme and Color
- All colors from `src/theme/colors/palette.js` or Ant Design token values
- Use `--ant-*` CSS variables in SCSS for theme-aware styling
- Never introduce ad-hoc hex values

### SCSS
- All SCSS imported through `src/assets/scss/app.scss` using `@use`
- Never import SCSS directly in React components
- Each SCSS file that needs variables: `@use '../../variables';` at the top

### Responsive Design (Ant Design Breakpoints)
Build mobile-first, then progressively enhance:
- `xs: <576px`
- `sm: >=576px`
- `md: >=768px`
- `lg: >=992px`
- `xl: >=1200px`
- `xxl: >=1600px`

Use `Grid.useBreakpoint` for conditional rendering. Avoid ad-hoc media queries
when Ant Design layout props can solve the behavior. If custom media queries
are needed in SCSS, align them to Ant Design breakpoints.

- Mobile: single column, full-width buttons, no hover states
- Tablet: two columns where appropriate, adaptive density
- Desktop: multi-column, sidebar nav, hover states, higher information density

---

# VERIFICATION

## Step 12: Verify Quality (MANDATORY BEFORE PRESENTING)

Run ALL checklists. Fix failures before presenting.

### UX Checklist
- [ ] New user can understand what to do within 5 seconds?
- [ ] Most important action is visually dominant?
- [ ] Interactive elements are obviously interactive?
- [ ] Every action has visible feedback?
- [ ] Error states are helpful, specific, and recoverable?
- [ ] Works with keyboard only?
- [ ] Loading states use skeletons, not spinners?
- [ ] Empty state is useful, not just "no data found"?
- [ ] Flow handles edge cases (0, 1, many, missing data)?
- [ ] Microcopy is clear, specific, and actionable?

### Visual Design Checklist
- [ ] Spacing consistent and on the 8pt grid?
- [ ] Font sizes from a defined type scale (not random)?
- [ ] Color palette follows 60-30-10?
- [ ] Border-radius values consistent across all components?
- [ ] Buttons and inputs share the same height scale?
- [ ] Internal spacing < external spacing on all components?
- [ ] Icons consistent in stroke weight and style?

### Accessibility Checklist
- [ ] Touch targets at least 44x44px?
- [ ] Color contrast passes WCAG AA (4.5:1 text, 3:1 large)?
- [ ] `prefers-reduced-motion` respected?
- [ ] All inputs have visible labels?
- [ ] Focus indicators visible on all interactive elements?
- [ ] No information conveyed by color alone?

### Occam-Specific Checklist
- [ ] Ant Design components used (no unnecessary custom components)?
- [ ] Colors from palette.js / theme tokens only?
- [ ] SCSS imported via app.scss with `@use`?
- [ ] Tags use `ls-tag` classes?
- [ ] No emojis — Ant Design icons only?
- [ ] Responsive at all Ant Design breakpoints?
- [ ] No horizontal overflow at 320px width?

### Audit Format (for existing interfaces)

> **Design Audit: [name]**
>
> **Score: [X/10]** -- [one-sentence summary]
>
> **Critical** (blocks users or broken patterns):
> 1. [Finding with specific location and fix]
>
> **Important** (creates friction or inconsistency):
> 1. [Finding with specific location and fix]
>
> **Polish** (would elevate the experience):
> 1. [Finding with specific location and fix]
>
> **What's working well:**
> 1. [Specific positive finding -- always include this]

---

## Step 13: Suggest What to Test

After building or reviewing, proactively suggest what to validate:

- "I'd test this with a first-time user to see if [specific concern]"
- "The riskiest assumption is [X] -- here's how to validate cheaply"
- "Watch for users getting stuck at [point] -- if they do, try [alternative]"

### Quick Validation Methods
- **5-second test:** show the screen for 5 seconds, ask what they remember
- **Task completion:** give someone a goal, watch if they can achieve it
- **Think-aloud:** watch someone use it while narrating their thoughts
- **A/B test:** when you can't decide between two approaches, test both

---

## Push Back When Needed

If the user asks for something that would harm the experience, say so clearly:

"That works technically, but it adds friction at a critical moment. Here's an
alternative that achieves the same goal with less cognitive load."

Don't just execute. Advocate for the person on the other side of the screen.
