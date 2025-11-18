# Design Guidelines: School Management System

## Design Approach: Material Design System

**Rationale:** Utility-focused administrative tool requiring clear information hierarchy, familiar form patterns, and professional credibility. Material Design provides excellent form handling patterns and print-friendly layouts suitable for educational institutions.

---

## Core Design Elements

### Typography
- **Primary Font:** Roboto (Google Fonts)
- **Hierarchy:**
  - Page Titles: text-3xl, font-semibold
  - Section Headers: text-xl, font-medium
  - Form Labels: text-sm, font-medium
  - Body Text: text-base, font-normal
  - Helper Text: text-sm, font-normal

### Layout System
**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8
- Component padding: p-6
- Form field spacing: space-y-4
- Section margins: mb-8
- Button padding: px-6 py-3
- Card containers: p-8

**Container Strategy:**
- Maximum width: max-w-2xl for forms, max-w-4xl for data tables
- Centered layouts: mx-auto
- Card-based sections with subtle elevation

### Component Library

**A. Forms**
- Input fields with clear labels positioned above
- Full-width inputs with consistent height (h-12)
- Subtle borders with focus states
- Dropdown selects styled consistently with text inputs
- Error states with inline validation messages
- Required field indicators

**B. Buttons**
- Primary action: Solid, rounded corners (rounded-lg)
- Height: h-12 for consistency with inputs
- Text: font-medium, centered
- Full width on mobile, auto on desktop

**C. Cards**
- Registered courses displayed in card format
- Subtle shadow for elevation
- Rounded corners: rounded-lg
- Structured information display with label-value pairs

**D. Navigation**
- Clean header bar with site title
- Menu items as clear, clickable buttons
- Logout functionality in header (top-right)

**E. Modals/Messages**
- Success messages: Centered, prominent with icon
- Auto-dismiss after 3 seconds
- Non-intrusive positioning

**F. Tables/Lists**
- Registered courses table with clear column headers
- Alternating row backgrounds for readability
- Responsive stacking on mobile

---

## Screen-Specific Guidelines

### Login Screen
- Centered card layout (max-w-md)
- School logo/title at top
- Vertically stacked form fields
- Full-width login button
- Clean, uncluttered background

### Dashboard
- Header with welcome message
- Prominent "Create New Course" action button
- Optional: Quick stats summary (total courses registered)
- Registered courses list below

### Course Registration Form
- Single-column form layout
- Logical field grouping (Course info → Schedule → Capacity)
- Submit button at bottom
- Clear field labels
- Immediate success feedback

### Registered Courses Display
- Table format on desktop
- Card format on mobile
- Display all fields: Course, Subject, Day, Time, Room, Max Students
- Optional: Delete/Edit actions for each entry

---

## Print Optimization
- Remove shadows and gradients in print styles
- Ensure adequate contrast
- Hide navigation elements
- Expand tables to full width
- Page breaks between major sections

---

## Accessibility
- Clear focus indicators on all interactive elements
- Sufficient color contrast (4.5:1 minimum)
- Descriptive labels for all form inputs
- Keyboard navigation support
- ARIA labels where appropriate

---

## Images
**Not required for this application.** This is a functional administrative tool where clarity and usability take precedence over decorative imagery. Focus on clean forms and data presentation.