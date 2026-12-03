# UYIR — Blood Donor Finder
## Frontend Product Requirements Document (PRD)

### 1. Project Objective

Act as a Senior React Developer, Creative UI/UX Designer, and Frontend Architect.

Build a complete, interactive, resume-ready frontend application named **UYIR — Blood Donor Finder**.

**Tagline:** Every Drop Matters. Every Life Counts.

The application should demonstrate how people can discover blood donors, search by blood group and district, create blood requests, and manage donor availability.

Build a premium 2026 healthcare startup website with creative animations, modern layouts, and realistic demo functionality.

This is a frontend-only portfolio project. Do not implement a backend or database.

### 2. Technology Stack

- React.js + Vite
- JavaScript
- Bootstrap 5
- Custom CSS
- Framer Motion
- GSAP ScrollTrigger
- React Router DOM
- Lucide React
- Recharts
- LocalStorage

Do not use Tailwind CSS, Python, FastAPI, MySQL, Firebase, or Supabase.

### 3. UI/UX Design Direction

Create a visually outstanding, premium, modern 2026 website.

Do not create a plain website, a generic Bootstrap template, or an AI-looking interface.

Use:

- Cinematic hero section
- Realistic 3D-style floating blood drop
- Oversized editorial typography
- Asymmetrical layouts
- Premium healthcare photography
- Modern bento-grid layouts
- Subtle glassmorphism
- Layered visual compositions
- Floating information cards
- Elegant gradients
- Creative section transitions
- Custom interactive buttons
- Professional SaaS-style dashboards
- Balanced whitespace
- Consistent visual hierarchy

The website should feel professionally designed, meaningful, and memorable.

### 4. Branding and Colors

Brand name: UYIR

Color palette:

- Deep Burgundy: #8E1238
- Ruby Red: #E32650
- Warm Ivory: #FAF5EF
- Dark Plum: #24151C
- Rose Mist: #F2DCE2
- White: #FFFFFF

Typography:

- Headings: Manrope
- Body: Inter

Create a unique blood-drop-inspired logo.

Avoid excessive red backgrounds, excessive gradients, repetitive cards, and unnecessary visual effects.

### 5. Animation Requirements

Implement:

- Cinematic hero text reveal
- Floating 3D-style blood-drop animation
- Mouse-responsive parallax
- Animated heartbeat line
- Scroll-triggered animations
- Staggered card reveals
- Smooth image reveal animations
- Interactive blood-group selection
- Animated statistics counters
- Button hover effects
- Smooth page transitions
- Animated dashboard charts
- Mobile navigation animations
- Form success animations
- Loading and empty-state transitions

Use Framer Motion, GSAP, and CSS appropriately.

Animations should run smoothly on desktop and mobile.

Support prefers-reduced-motion.

Avoid scroll hijacking and unnecessary heavy 3D dependencies.

### 6. PNG Image Requirements — Mandatory

All website images must be PNG files and stored locally inside `src/assets/`.

Create the following asset structure:

- src/assets/images/hero/
- src/assets/images/donors/
- src/assets/images/awareness/
- src/assets/images/illustrations/
- src/assets/images/backgrounds/
- src/assets/logos/
- src/assets/fonts/

Required image assets:

- uyir-logo.png
- hero-blood-drop.png
- hero-blood-donation.png
- donor-community.png
- blood-donation-awareness.png
- donation-process.png
- help-save-lives.png
- about-uyir.png
- login-illustration.png
- registration-illustration.png
- empty-donors.png
- empty-requests.png

Image rules:

- Import images directly from src/assets into React components.
- Do not store website images in the public folder.
- Do not use external image URLs or placeholder image websites.
- Use transparent PNG backgrounds for floating hero visuals.
- Use realistic, premium healthcare imagery.
- Optimize all PNG images for performance.
- Add appropriate alt text.
- Lazy-load below-the-fold images.
- Use original or properly licensed images.
- Document image sources in docs/ASSET_CREDITS.md.
- Use Lucide React for functional interface icons.

If image generation is available, create suitable original PNG assets.

If image generation is unavailable, report the missing images with their exact filenames, required dimensions, and intended visual appearance. Use temporary CSS-based visuals without broken image references.

Do not pretend that missing images have been generated.

### 7. Home Page

Build a premium landing page with the following sections.

**Navigation Bar**

- UYIR logo
- Home
- Find Donors
- Blood Requests
- About
- Contact
- Login
- Become a Donor CTA
- Responsive mobile menu

**Cinematic Hero Section**

Use an asymmetrical split-screen composition.

Left side:

- Small introductory label
- Large editorial headline
- Supporting description
- Find a Donor button
- Become a Donor button

Hero headline:

**A single drop. A second chance.**

Right side:

- Large realistic floating blood-drop PNG
- Animated heartbeat line
- Floating blood-group labels
- Subtle parallax effects
- Layered decorative elements

Make this section visually impressive and memorable.

**Interactive Blood Group Section**

Display eight interactive blood-group options:

A+, A-, B+, B-, AB+, AB-, O+, O-.

Selecting a blood group should highlight the selected option and allow users to navigate to filtered donor results.

**Quick Donor Search**

Include:

- Blood group dropdown
- District dropdown
- Availability filter
- Find Donors button

**Community Statistics**

Create an animated bento-grid section showing:

- Sample registered donors
- Available donors
- Active blood requests
- District coverage

Calculate statistics from fictional sample data and clearly label them as demo statistics.

**Additional Sections**

- How It Works
- Recent Blood Requests
- Blood Donation Awareness
- Community Information
- FAQ Accordion
- Become a Donor CTA
- Professional Footer

Do not fabricate real partnerships, testimonials, or lives-saved statistics.

### 8. Find Donors Page

Create a modern donor discovery interface.

Include:

- Search bar
- Blood group filter
- District filter
- City filter
- Availability filter
- Clear filters button
- Results count
- Pagination
- Responsive donor cards
- Loading state
- Empty state

Each donor card should display:

- Fictional donor name
- Blood group
- District
- City
- Availability status
- View Profile button
- Request Contact button

All filters and search functionalities must work using local sample data.

Do not display real donor contact information.

### 9. Blood Requests Page

Display fictional blood requests with:

- Blood group
- District
- Hospital name
- Required date
- Requested units
- Demo urgency level
- Request status
- View Details button
- Respond button

Implement working search, filters, pagination, and request details.

### 10. Create Blood Request Page

Build a modern request creation form with:

- Blood group
- District
- Hospital name
- Units required
- Required date
- Urgency
- Additional description

Implement form validation, success notifications, and LocalStorage persistence.

Clearly instruct users to enter fictional information only.

### 11. Login and Registration Pages

Create premium split-screen authentication pages using local PNG illustrations.

Include:

- Email input
- Password input
- Password visibility toggle
- Form validation
- Donor or requester role selection
- Demo login button
- Demo registration

Authentication must be simulated.

Do not store passwords, real credentials, or authentication tokens in LocalStorage.

Use predefined fictional demo accounts.

### 12. Donor Dashboard

Create a premium SaaS-style dashboard containing:

- Responsive sidebar
- Personalized welcome section
- Blood group display
- Availability toggle
- Incoming blood requests
- Pending requests
- Accepted requests
- Sample donation history
- Notification center
- Demo profile settings

Allow users to accept or decline sample requests.

Persist non-sensitive demo state using LocalStorage.

### 13. Requester Dashboard

Include:

- Overview statistics
- Create Blood Request button
- Active requests
- Pending donor responses
- Accepted donor responses
- Closed requests
- Cancel request action
- Close request action
- Notification center
- Demo profile settings

Simulate a consent-based contact-sharing workflow using fictional information only.

Clearly indicate that this is a simulation, not real secure communication.

An admin dashboard is not required.

### 14. About and Contact Pages

**About Page**

- UYIR's purpose
- Mission and vision
- How the platform works
- Community-focused concept
- Privacy principles
- Project limitations
- Premium PNG images and scroll animations

**Contact Page**

- Name
- Email
- Subject
- Message
- Submit button
- Form validation
- Success feedback

Simulate contact form submission without sending real emails or storing personal information.

### 15. Functional Requirements

Ensure all visible buttons, forms, filters, and navigation links work.

Implement:

- React Router navigation
- Donor search and filtering
- Donor profile modal
- Demo login and logout
- Demo registration
- Role-based dashboard navigation
- Blood request creation
- Request acceptance and rejection
- Request cancellation and closure
- Availability toggle
- Simulated contact-sharing consent
- Notification read status
- Toast notifications
- Confirmation dialogs
- FAQ accordion
- Custom 404 page
- Reset demo data option

Do not create non-functional buttons.

### 16. Sample Data and Sri Lanka Localization

Create approximately 20 fictional donor profiles and 10 fictional blood requests.

Include all eight blood groups and all 25 Sri Lankan districts:

Colombo, Gampaha, Kalutara, Kandy, Matale, Nuwara Eliya, Galle, Matara, Hambantota, Jaffna, Kilinochchi, Mannar, Mullaitivu, Vavuniya, Trincomalee, Batticaloa, Ampara, Kurunegala, Puttalam, Anuradhapura, Polonnaruwa, Badulla, Monaragala, Ratnapura, and Kegalle.

Use English as the website language.

Use Asia/Colombo for local date and time display.

Keep mock data separate from UI components.

Create a reusable mock service layer so that a real backend can be integrated later.

Use LocalStorage only for non-sensitive fictional demonstration data.

### 17. Project Architecture

Create a clean and maintainable structure:

```
UYIR/
  src/
    assets/
      images/
        hero/
        donors/
        awareness/
        illustrations/
        backgrounds/
      logos/
      fonts/
    components/
      common/
      home/
      donors/
      requests/
      dashboard/
    layouts/
    pages/
    dashboards/
      donor/
      requester/
    context/
    hooks/
    data/
    services/
    routes/
    utils/
    styles/
    App.jsx
    main.jsx
  docs/
    PRD.md
    ASSET_CREDITS.md
  index.html
  package.json
  vite.config.js
  .gitignore
  README.md
```

Do not place the entire application inside App.jsx.

Use reusable React components and consistent design tokens.

### 18. Responsive Design

Test the application at:

- 360px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Ensure:

- No horizontal overflow
- Responsive navigation
- Responsive hero composition
- Mobile-friendly forms
- Responsive dashboards
- Responsive charts
- Accessible typography
- Keyboard navigation
- Visible focus indicators
- Accessible color contrast
- Touch-friendly buttons
- Reduced-motion support

### 19. Performance Requirements

- Optimize PNG images.
- Lazy-load below-the-fold assets.
- Use route-based code splitting where useful.
- Avoid unnecessary dependencies.
- Avoid unnecessary re-renders.
- Clean up animation listeners.
- Prevent layout shifts.
- Maintain smooth animations.
- Ensure no browser console errors.

### 20. Medical Safety and Privacy

UYIR is a frontend portfolio demonstration, not a real emergency medical service.

- Use fictional sample data only.
- Do not collect real medical or personal information.
- Do not determine medical eligibility.
- Do not recommend blood compatibility.
- Do not guarantee blood availability.
- Do not claim affiliation with hospitals or government organizations.
- Display a clear demo disclaimer.
- Advise users facing medical emergencies to contact their hospital or official emergency services directly.

### 21. Implementation Phases

**Phase 1 — Setup**

- Inspect the current workspace.
- Verify Node.js and npm.
- Initialize React and Vite.
- Install necessary local dependencies.
- Create the folder structure.
- Save this PRD in docs/PRD.md.

**Phase 2 — Design System**

- Configure Bootstrap.
- Create custom CSS design tokens.
- Establish typography and branding.
- Prepare PNG assets.
- Create reusable UI components.

**Phase 3 — Public Website**

- Build the premium home page.
- Build donor search.
- Build blood request pages.
- Build about and contact pages.
- Implement animations and responsive layouts.

**Phase 4 — Demo Functionalities**

- Build demo authentication.
- Build donor and requester dashboards.
- Implement mock services.
- Implement LocalStorage persistence.
- Connect all demo workflows.

**Phase 5 — Testing and Final Polish**

- Verify all routes.
- Test all buttons and forms.
- Test search and filters.
- Test dashboard actions.
- Test LocalStorage persistence.
- Check responsive layouts.
- Check image loading.
- Review animation performance.
- Fix verified bugs.
- Run npm run build.
- Complete documentation.

### 22. Codex Usage and Efficiency

Use the available Codex usage limits efficiently.

- Avoid unnecessary repeated file reads.
- Avoid repeatedly reinstalling dependencies.
- Avoid unnecessary large command outputs.
- Reuse components instead of duplicating code.
- Do not repeatedly rebuild the entire application for minor changes.
- Perform targeted checks during development.
- Run comprehensive testing after implementation.
- Keep progress reports concise.
- Prioritize core functionality and premium visual quality.

### 23. Mandatory Development Rules

- Work only inside the current UYIR workspace.
- Verify the workspace before making changes.
- Do not modify other projects.
- Do not create a backend or database.
- Do not modify system settings.
- Do not install global packages.
- Do not delete unrelated files.
- Do not expose credentials.
- Do not use paid services.
- Do not commit or push to GitHub.
- Do not deploy to Vercel.
- Ask before destructive or irreversible actions.
- Do not claim that untested functionality works.
- Report missing assets and failed tests honestly.

### 24. Final Deliverables

Provide:

1. Completed application features.
2. Project folder structure.
3. PNG assets created or missing.
4. Implemented animations.
5. Functional testing results.
6. Responsive testing results.
7. Production build result.
8. Remaining issues.
9. Local application run command.
10. Professional README.
11. Short ATS-friendly resume description.
12. Three resume bullet points.
13. Portfolio project description.

Describe the project accurately as an interactive frontend application, not a full-stack application.

### 25. Start Implementation

Start implementing the application now.

Proceed through all five phases without waiting for approval between routine, non-destructive development tasks.

Prioritize premium 2026 UI design, creative animations, responsive layouts, and working demo functionality.

Do not make the website look plain or like a generic Bootstrap template.

Complete the frontend application, verify the production build, and provide the final implementation report.

Stop before GitHub push or deployment.