# Specification

## Summary
**Goal:** Build a modern, premium, mobile-first responsive SaaS marketing homepage for “Cravvo” that clearly positions it as a dine-in restaurant operating system (not a delivery/discount app), using English copy throughout.

**Planned changes:**
- Create a single responsive homepage with a cohesive premium “operational SaaS” theme (colors, typography, spacing, components) and avoid a blue+purple gradient look.
- Implement homepage sections in this exact order: Hero (headline/subheadline + CTAs “For Restaurants” and “For Diners”), Problem, How Cravvo Works (visual flow), Core Product Pillars, For Customers, For Restaurants (with dashboard-style visual), Smart Kitchen Advantage (with mini-diagram), Pricing (Basic ₹1,499/month; Pro ₹3,999/month; Enterprise Custom), Why Cravvo Wins, and final Call to Action (“Partner With Cravvo” + “Request a Demo”).
- Build the “How Cravvo Works” flow diagram as a desktop horizontal/stepped timeline and a mobile vertical stepper, with icons, labels for all 7 steps, and subtle scroll-triggered animations.
- Add icons and concise descriptions for the five Core Product Pillars, plus a clear split layout for “For Customers” vs “For Restaurants” benefit lists.
- Add a “Smart Kitchen Advantage” explanation of Kitchen Order Grouping with a simple visual aid covering batching, time-based grouping, reduced stress/manpower, and faster consistent service.
- Add static generated image assets under `frontend/public/assets/generated` and reference them directly from the frontend.

**User-visible outcome:** Visitors can view a polished, premium Cravvo marketing homepage that clearly explains the dine-in operating system concept, how the flow works, key benefits for diners and restaurants, kitchen advantages, pricing, and prominent demo/partnership CTAs—across mobile, tablet, and desktop.
