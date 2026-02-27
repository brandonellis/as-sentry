---
description: Check compliance with development rules across all projects
---

# Rules Compliance Check

## Purpose
Ensure all development rules are being followed across the AS-Sentry codebase.

## When to Run
- Before major releases
- During code reviews
- When onboarding new developers
- Monthly maintenance checks

## Checklist

### Frontend (as-sentry-client & as-sentry-central)
- [ ] Functional components with hooks used
- [ ] Custom hooks in `src/hooks/` folder
- [ ] Context API for state management
- [ ] PropTypes implemented
- [ ] Ant Design components used first
- [ ] SCSS in assets directory for styling
- [ ] Professional UI/UX standards met
- [ ] Accessibility (4.5:1 contrast, focus states)
- [ ] Touch targets (44x44px minimum)
- [ ] Loading states implemented

### Website (as-sentry-website)
- [ ] SEO guidelines followed
- [ ] Meta tags complete
- [ ] Alt text on images
- [ ] Semantic HTML used
- [ ] Core Web Vitals optimized
- [ ] Mobile-responsive design
- [ ] SERP analysis done for content
- [ ] Structured data implemented
- [ ] Google SEO guidelines followed

### Backend (as-sentry-platform)
- [ ] Laravel conventions followed
- [ ] No hardcoded config values
- [ ] Eager loading used to avoid N+1
- [ ] Soft deletes implemented
- [ ] Proper error handling

### Mobile (as-sentry-mobile)
- [ ] Styles in `src/styles/` folder
- [ ] Component-specific style files
- [ ] React Native best practices

## Common Violations to Watch
1. Missing PropTypes in React components
2. Hardcoded business logic values
3. Missing alt text on images
4. Generic anchor text ("click here")
5. Inline styles instead of SCSS
6. Missing loading states
7. Accessibility issues

## Tools for Validation
- ESLint for JavaScript/React
- Stylelint for CSS/SCSS
- PHP CS Fixer for Laravel
- Lighthouse for website performance
- Rich Results Test for structured data
