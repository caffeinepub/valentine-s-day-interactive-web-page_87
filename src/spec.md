# Specification

## Summary
**Goal:** Add a brief, subtle interaction animation on the Valentine page when the user switches themes via the ThemeSelector, without affecting usability or layout.

**Planned changes:**
- Trigger a small, unobtrusive decorative animation (< 1s) on theme switch within the Valentine page (e.g., pulse/sparkle/heart-burst near the ThemeSelector or a short page-wide color wash).
- Implement animation styles using the existing Tailwind/CSS setup (including any needed keyframes/classes in `frontend/src/index.css`) and scope usage to the Valentine page so unrelated pages/styles aren’t impacted.
- Respect `prefers-reduced-motion` by disabling or significantly minimizing the animation while keeping theme switching immediate.

**User-visible outcome:** When switching themes on the Valentine page, users see a quick, sweet animation that doesn’t block interaction, works on desktop/mobile, and honors reduced-motion settings.
