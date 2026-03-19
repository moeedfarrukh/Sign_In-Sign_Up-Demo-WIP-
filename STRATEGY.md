# M's App — Sign / Sign Up Journey Strategy

## Executive Summary

M's App is a food delivery and marketplace platform serving three user types: **Customers** (order food), **Riders** (deliver), and **Merchants** (sell). This document defines the strategy for the Sign / Sign Up Journey—the first experience that shapes trust, conversion, and long-term engagement.

---

## Vision

**Goal:** A seamless, role-aware onboarding experience that gets users into the right flow quickly, reduces friction, and sets clear expectations for each user type.

**Principles:**
- **Role-first:** Show the right journey for Customer, Rider, or Merchant from the start
- **Progressive disclosure:** Ask only what’s needed at each step
- **Consistent across devices:** Mobile and desktop parity
- **Trust-building:** Clear legal links, verification steps, and security cues

---

## User Segments & Journeys

### 1. Customer
- **Intent:** Order food, browse marketplace, earn rewards
- **Journey:** Sign in → (optional) Complete profile → Dashboard
- **Key steps:** Social/email login, language preference, saved addresses, payment methods
- **Success metric:** Time to first order

### 2. Rider
- **Intent:** Deliver orders, earn money
- **Journey:** Sign in → Forgot/Set password → ID & license upload → Bank details → Dashboard
- **Key steps:** Verification, payout setup, shift availability
- **Success metric:** Time to first delivery

### 3. Merchant
- **Intent:** List menu, receive orders, manage store
- **Journey:** Sign in → Business info → Menu upload → Store setup → Dashboard
- **Key steps:** Verification, menu items, store hours, bank details
- **Success metric:** Time to first order received

---

## Strategic Pillars

### 1. Conversion Optimization
- **Reduce steps:** Combine where possible (e.g., password + profile)
- **Skip options:** Allow “Skip for now” with follow-up reminders
- **Social login:** Prioritize Apple, Google, Facebook for speed
- **Email fallback:** Always available for users who prefer it

### 2. Trust & Security
- **Transparency:** Clear T&Cs and Privacy Policy links
- **Verification:** Visible status for ID, license, bank
- **Security cues:** HTTPS, password strength, 2FA option
- **Data handling:** Explain what’s collected and why

### 3. Role Differentiation
- **Visual cues:** Role-specific colors (Customer: purple, Rider: teal, Merchant: amber)
- **Content:** Role-specific copy, examples, and CTAs
- **Dashboard preview:** Show what each role gets after signup

### 4. Accessibility & Inclusion
- **WCAG 2.1 AA:** Keyboard, screen reader, contrast
- **Language:** Plan for i18n from the start
- **Device support:** Mobile-first, responsive desktop

---

## Tactics

### Short-term (0–3 months)
1. Connect to auth API and validate flows end-to-end
2. Implement forgot password and reset flows
3. Add document upload for Rider verification
4. Launch basic dashboards per role

### Medium-term (3–6 months)
1. OAuth integration (Apple, Google, Facebook)
2. Bank account linking
3. Merchant business verification
4. Analytics and funnel tracking

### Long-term (6–12 months)
1. 2FA and advanced security
2. Multi-language support
3. A/B testing and optimization
4. Personalization based on role and behavior

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Sign-up completion rate | > 60% | % who finish journey |
| Time to first action | < 5 min (Customer) | From start to order |
| Rider onboarding time | < 15 min | To first delivery |
| Merchant onboarding time | < 30 min | To first order received |
| Drop-off by step | < 15% per step | Funnel analysis |
| Support tickets (auth) | < 5% of signups | Post-launch |

---

## Competitive Positioning

- **Differentiation:** Single app for Customer, Rider, Merchant with role switching
- **UX:** Neo-brutalist, clear, role-aware design
- **Speed:** Social login, skip options, progressive steps
- **Trust:** Visible verification, clear legal, security focus

---

## Risks & Assumptions

### Assumptions
- Users can self-select role (Customer/Rider/Merchant) accurately
- Social login adoption is high
- Verification can be async (no real-time blocking)
- Backend APIs will support planned flows

### Risks
- **Complexity:** Three roles may confuse some users → Mitigation: Clear labels, examples
- **Verification delays:** Slows Rider/Merchant onboarding → Mitigation: Set expectations, status updates
- **Fragmentation:** Different flows per role → Mitigation: Shared design system, consistent patterns

---

## Stakeholders

| Role | Responsibility |
|------|-----------------|
| Product | Prioritization, metrics, roadmap |
| Design | UX, accessibility, design system |
| Engineering | Implementation, API integration |
| Legal | T&Cs, Privacy, compliance |
| Support | Feedback, edge cases, documentation |

---

## Appendix: Journey Steps Reference

| Step | Customer | Rider | Merchant |
|------|----------|-------|----------|
| 1. Sign in | ✓ | ✓ | ✓ |
| 2. Forgot Password | ✓ | ✓ | ✓ |
| 3. Set New Password | ✓ | ✓ | ✓ |
| 4. Account Setup | Optional | ID, License | Business info |
| 5. Complete Profile | Bank, Address | Bank, Payout | Menu, Store |
| 6. Dashboard | Overview, Orders | Shift, Earnings | Orders, Menu |

---

*Last updated: March 2025*
