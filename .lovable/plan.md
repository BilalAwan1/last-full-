

# Lead Management System — Implementation Plan

## Overview
A modern, professional Lead Management System with a premium SaaS look and feel. The app will be frontend-only with local state management, featuring four main pages and a consistent deep blue/indigo/purple theme.

---

## Global Theme & Styling
- **Primary palette**: Deep Blue (#3B82F6) with blue-to-purple gradient accents (#6366F1 → #8B5CF6)
- **Light gray background** (#F5F5F5), white cards with subtle shadows and rounded corners
- **Clean typography** with consistent 8px grid spacing
- **Smooth hover animations** on buttons, cards, and table rows
- **Toast notifications** for success/error feedback using Sonner

---

## Pages

### 1. Landing Page
- Full-width hero section with headline, subheadline, and a minimal graphic/illustration placeholder
- Two CTA buttons: "Sign Up" (gradient primary) and "Login" (secondary)
- Simple footer with Privacy, Terms, and Contact links

### 2. Login Page
- Centered card with app logo/name
- Email and Password fields
- "Login" button, "Forgot Password?" link, and link to Sign Up
- On login, navigates to Dashboard

### 3. Sign Up Page
- Centered card matching login style
- Full Name, Email, Password, and Confirm Password fields with validation
- "Sign Up" button and link to Login
- On successful sign-up, redirects to Dashboard

### 4. Dashboard (Leads Management)
- **Top Navbar**: App name with subtitle, user profile placeholder on the right
- **Statistics Cards**: 5 cards showing Total Leads, New, Contacted, Qualified, and Closed counts with colored indicators and hover effects
- **Add Lead Form** (expandable card or modal): Full Name, Email, Phone, Status dropdown, Lead Source — with validation and submit/cancel buttons
- **Leads Table**: Searchable, filterable by status, with colored status badges (New=Blue, Contacted=Yellow, Qualified=Green, Closed=Gray), pagination, hover row effects, and Edit/Delete actions
- **Empty state** illustration when no leads exist
- **Mobile responsive**: Cards stack vertically, table converts to card-based layout on small screens

---

## Data & State
- All data managed in React local state (no backend)
- Sample/seed leads pre-populated for demo purposes
- Add, edit, and delete leads with toast feedback

## Responsiveness
- Mobile-first approach: stacked cards and forms on small screens
- Tablet/desktop: grid layouts for stats cards and side-by-side form fields

