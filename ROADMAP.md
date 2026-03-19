# M's App — Sign / Sign Up Journey Roadmap

## Overview

This roadmap outlines the development phases, milestones, and feature priorities for the M's App authentication and onboarding experience.

---

## Phase 1: Foundation (Current)

**Status:** In progress  
**Focus:** Core UX, design system, responsive flows

### Completed
- [x] Multi-role login (Customer, Rider, Merchant)
- [x] Step-based journey (Sign in → Dashboard)
- [x] Device previews (Mobile, Laptop)
- [x] Card popup modal for expanded view
- [x] Step modal for all journey steps
- [x] Centered layout across modals and device views
- [x] Neo-brutalist design system
- [x] Email login page (separate flow)

### In Progress
- [ ] Backend integration (auth API)
- [ ] Form validation hardening
- [ ] Accessibility audit (WCAG 2.1)

---

## Phase 2: Authentication & Security

**Target:** Q2 2025  
**Focus:** Secure auth, session management, password flows

### Milestones

| Milestone | Description | Priority |
|-----------|-------------|----------|
| M2.1 | Integrate OAuth (Apple, Google, Facebook) | High |
| M2.2 | Forgot password flow (email + token) | High |
| M2.3 | Set new password / account setup API | High |
| M2.4 | Session persistence & refresh tokens | Medium |
| M2.5 | Two-factor authentication (2FA) | Medium |
| M2.6 | Rate limiting & brute-force protection | High |

### Deliverables
- Working forgot password flow
- Secure password reset with expiry
- Social login callbacks
- Session storage strategy

---

## Phase 3: Account Setup & Verification

**Target:** Q3 2025  
**Focus:** ID verification, bank details, profile completion

### Milestones

| Milestone | Description | Priority |
|-----------|-------------|----------|
| M3.1 | ID card & license upload (Rider) | High |
| M3.2 | Bank account linking (Rider, Merchant) | High |
| M3.3 | Business verification (Merchant) | High |
| M3.4 | Document review status & notifications | Medium |
| M3.5 | Profile completion progress indicator | Medium |

### Deliverables
- File upload with validation (size, type)
- Secure document storage
- Verification status dashboard
- Skip-for-now with reminders

---

## Phase 4: Dashboard & Post-Onboarding

**Target:** Q4 2025  
**Focus:** Role-specific dashboards, navigation, personalization

### Milestones

| Milestone | Description | Priority |
|-----------|-------------|----------|
| M4.1 | Customer dashboard (Overview, Language, Bank, User info) | High |
| M4.2 | Rider dashboard (Shift, Profile, Earnings) | High |
| M4.3 | Merchant dashboard (Orders, Menu, Store, Settings) | High |
| M4.4 | Real-time data integration | Medium |
| M4.5 | Onboarding completion tracking | Low |

### Deliverables
- Functional dashboard tabs
- Role-specific widgets
- Deep links from journey to dashboard sections

---

## Phase 5: Polish & Scale

**Target:** Q1 2026  
**Focus:** Performance, analytics, localization

### Milestones

| Milestone | Description | Priority |
|-----------|-------------|----------|
| M5.1 | Performance optimization (LCP, CLS) | High |
| M5.2 | Analytics (funnel, drop-off, conversion) | Medium |
| M5.3 | Multi-language support (i18n) | Medium |
| M5.4 | A/B testing framework | Low |
| M5.5 | Error tracking & monitoring | High |

### Deliverables
- Core Web Vitals compliance
- Funnel analytics dashboard
- Localized strings for 2+ languages

---

## Dependencies

- **Backend API:** Auth, user, verification endpoints
- **Storage:** Document upload, session storage
- **Third-party:** OAuth providers, payment/bank APIs
- **Design:** Final assets, copy, legal text

---

## Risk & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| OAuth provider delays | High | Fallback to email-only initially |
| Verification bottleneck | Medium | Async review, clear status UX |
| Mobile performance | Medium | Lazy load, optimize assets |

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2025-03 | Initial roadmap |
