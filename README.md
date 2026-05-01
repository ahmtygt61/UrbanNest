# UrbanNest UI Project Report

## 1) Project Information
- **Course project type:** Website design and UI testing prototype
- **Technologies used:** `HTML`, `CSS`, `Bootstrap`, `JavaScript`
- **Website subject:** Real estate sales platform (UrbanNest)
- **Total page count:** **4 pages**
  - `index.html`
  - `listings.html`
  - `about.html`
  - `contact.html`

## 2) Group Members
> Update this section with real group data before final submission.

1. **Name Surname** - **Student No:** 00000000000
2. **Name Surname** - **Student No:** 00000000000
3. **Name Surname** - **Student No:** 00000000000 *(optional if group is 2 people)*

## 3) Duty Distribution
- **Member 1:** Information architecture, page skeletons, navigation structure
- **Member 2:** Visual design, CSS/Bootstrap layout and responsive behavior
- **Member 3 (optional):** JavaScript interactions, form validation, usability testing scenarios

## 4) Project Introduction
UrbanNest is designed as a **real estate UI prototype** to support user interface evaluation and testing.  
The site includes complete and connected navigation, filtering behavior, and form validation feedback to enable scenario-based tests in class presentations.

## 5) Requirements Process

### 5.1 Requirement Gathering Techniques Used
The project follows multiple methods from the course:

1. **Observing Users**
   - Observed how users scan listings, search by location, and compare price quickly.
2. **Interviewing Users**
   - Short interviews focused on pain points in property search and contact forms.
3. **Questionnaires/Surveys**
   - Gathered preferences about filter controls, page readability, and trust indicators.

### 5.2 Target Users and Characteristics
- **User Group A:** First-time home buyers
  - Need clear steps and simple terminology.
- **User Group B:** Property investors
  - Need fast filtering and comparable listing info.
- **User Group C:** Users with visual limitations
  - Need high contrast, readable typography, consistent control placement.

### 5.3 User Needs
- Find property categories rapidly (house/apartment/commercial).
- Filter by location and budget with minimal effort.
- Access clear feedback while submitting contact forms.
- Navigate between pages without confusion.

### 5.4 User Work Description (Goal, Tasks, Actions)

#### Scenario
“A user wants to find an apartment in Downtown under a certain budget and send a request.”

#### Use Case
- **Actor:** Buyer
- **Goal:** Discover suitable property options and send inquiry
- **Main Flow:**
  1. Open `listings.html`
  2. Apply type, location, and budget filters
  3. Compare listing cards
  4. Go to `contact.html`
  5. Submit contact form successfully

#### Task Analysis
- Identify category
- Narrow by constraints
- Compare alternatives
- Complete communication action

### 5.5 Requirements with Psychological + UX Principles

#### Four Psychological Principles
1. **Perception:** high contrast and clear labels
2. **Attention:** primary actions visually emphasized
3. **Memory load reduction:** repeated navigation and familiar patterns
4. **Feedback expectation:** immediate validation and success messages

#### Experience Principles
1. **Visibility:** important controls (filters, submit, navigation) are always visible
2. **Affordance:** buttons, inputs, and filter chips clearly indicate clickability
3. **Feedback:** filter results and form validation states are directly shown

## 6) Design Process

### 6.1 Conceptual Design and Content Diagram (4 Steps)
1. **Define content objects:** pages, listings, filters, contact fields
2. **Define relationships:** navigation between pages and interaction flow
3. **Define hierarchy:** global nav -> page title -> task controls -> output content
4. **Define transitions:** movement from discovery (`listings`) to action (`contact`)

#### Content Diagram (Textual)
`Home` -> `Listings` -> `Contact`  
`Home` -> `About`  
`Listings` -> `Contact`

### 6.2 UI Principles
- **Simplicity:** each page has one dominant purpose
- **Structure:** consistent header-main-footer architecture
- **Consistency:** same navigation and style tokens across all pages
- **Tolerance:** user errors in forms are handled with guidance (not hard failure)

### 6.3 Human-Action Cycle Critique (Norman)
1. **Forming goal:** user decides to find a property
2. **Forming intention:** chooses filtering action
3. **Specifying action:** selects type/location/budget
4. **Executing action:** clicks filter button
5. **Perceiving system state:** sees filtered cards
6. **Interpreting state:** checks if results match expectation
7. **Evaluating outcome:** proceeds to contact or refines search

### 6.4 Interaction Styles
- Menu-based navigation (top navbar)
- Form fill-in (contact and filtering fields)
- Direct manipulation (filter buttons)
- Feedback-driven interaction (validation/success messages)

### 6.5 Graphical Interface Controls and Rationale
- **Navbar:** global orientation and fast page switching
- **Buttons:** clear primary actions (`Filter`, `Submit`)
- **Select boxes:** constrained and quick option selection
- **Input fields:** flexible text for location and message
- **Cards:** easy visual comparison of listings

## 7) Cross-Browser and Link/Image Reliability
- Navigation links are internal and checked for continuity.
- The project avoids template-generated dependencies.
- UI components rely on stable Bootstrap CDN references.
- No dead-end links are left in the final 4-page structure.

## 8) Deficiencies / Limitations
- Backend and database are not included (frontend-only project).
- Listing data is static mock data for testing.
- Advanced accessibility testing (screen reader audit) is partial and can be extended.

## 9) Files to Upload (ZIP)
Include at minimum:
- `README.md`
- `index.html`
- `listings.html`
- `about.html`
- `contact.html`
- `styles.css`
- `script.js`

## 10) Presentation (PPT) Flow Suggestion
1. Project purpose and scope
2. Requirement gathering methods
3. User analysis and personas
4. Scenario + use case + task analysis
5. Principles applied (psychology + UX)
6. Conceptual design and content diagram
7. UI design principles and human-action cycle critique
8. Live demo of 4-page website
9. Limitations and future improvements

