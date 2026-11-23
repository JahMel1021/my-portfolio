# My Portfolio — Milestone 2 Refinement

This project contains three pages: Home (`index.html`), Projects (`projects.html`), and About / Contact (`about.html`).

## Accessibility improvements

Each item below describes one accessibility improvement made to the website:

- Added a skip-to-main-content link on all three pages so keyboard users can bypass repeated navigation.
- Added descriptive page titles and page descriptions to help visitors identify each page.
- Added a named main-navigation landmark and marked the current page link with `aria-current="page"`.
- Kept a clear heading structure so each page's content is easier to understand with assistive technology.
- Added visible keyboard-focus styling so visitors can see which link or control is selected.
- Used semantic sections and articles to give related page content meaningful structure.
- Added a contact form with a visible label for every input, plus a fieldset and legend to group the message fields.
- Added required-field checks, email-format validation, field-specific error text, and `aria-invalid` states to explain form problems to assistive technology.
- Added an announced form feedback area so users are told when fields need correction.
- Added responsive layouts so content can reflow on smaller screens without relying on a fixed-width design.

## WAVE accessibility test results

The published website was tested with the WAVE Web Accessibility Evaluation Tool on November 22, 2026. The results shown by WAVE were:

| Page | Errors | Contrast errors | Alerts |
|---|---:|---:|---:|
| Home (`index.html`) | 0 | 0 | 1 |
| Projects (`projects.html`) | 0 | 0 | 0 |
| About / Contact (`about.html`) | 0 | 0 | 0 |

- The Home page's one WAVE alert was **“Adjacent links go to the same URL”** (also described by WAVE as a redundant link). WAVE classifies this as an alert, not an error; it asks the developer to review adjacent links that lead to the same destination.
- The Projects and About / Contact pages showed no WAVE errors, contrast errors, or alerts.
- WAVE displayed an AIM Score of 10 out of 10 on all three page scans shown during testing.
- WAVE also states that manual testing is still necessary, so these results do not by themselves prove complete accessibility or WCAG conformance.

## Color contrast

The same color palette is used across all three pages. The following palette combinations were calculated against WCAG contrast targets for normal text (at least 4.5:1) and large text (at least 3:1):

| Combination | Approximate contrast ratio |
|---|---:|
| Navy `#1e3a5f` on white `#ffffff` | 11.50:1 |
| White `#ffffff` on navy `#1e3a5f` | 11.50:1 |
| Blue link `#1d4ed8` on white `#ffffff` | 6.70:1 |
| Body text `#263445` on page background `#f4f7fb` | 11.78:1 |
| Body text `#263445` on white `#ffffff` | 12.65:1 |
| Navy `#1e3a5f` on soft blue `#e5efff` | 9.93:1 |
All listed color combinations were verified using the WebAIM Contrast Checker on November 22, 2026, and passed WCAG AA for normal text.
All listed color combinations exceed the WCAG AA contrast ratio for normal text. These are palette calculations; WAVE's zero contrast-error results were separately confirmed on all three published pages. The assignment also asks that the combinations be checked with the WebAIM Contrast Checker.

## Visual design and Gestalt principles

- **Proximity:** Related content is placed close together inside each project card and information card, helping visitors understand which title and description belong together.
- **Similarity:** The same navigation, typography, card shapes, button treatment, and color palette are repeated across all three pages so similar elements are easy to recognize.
- **Figure–ground:** The dark navy header and navigation stand apart from the light page background, helping the main areas of the site remain visually distinct.

## Contact form note

The contact form currently performs front-end validation in the browser. It does not deliver or store messages; a form service or server-side handler must be connected before it can receive real submissions.

## Files

- `index.html` — Home page
- `projects.html` — Projects page
- `about.html` — About and Contact page
- `style.css` — Shared styles and color palette
- `form.js` — Accessible contact form validation
- `portfolio-wireframe.png` — Original project wireframe
