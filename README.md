# My Portfolio — Milestone 2 Refinement

This project contains three pages: Home (`index.html`), Projects (`projects.html`), and About / Contact (`about.html`).

## Accessibility improvements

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

## Color contrast

The same color palette is used across all three pages. The text and interface colors were selected to meet WCAG AA contrast targets for normal text (at least 4.5:1) and large text (at least 3:1).

| Combination | Approximate contrast ratio |
|---|---:|
| Navy `#1e3a5f` on white `#ffffff` | 11.4:1 |
| White `#ffffff` on navy `#1e3a5f` | 11.4:1 |
| Blue link `#1d4ed8` on white `#ffffff` | 6.7:1 |
| Body text `#263445` on page background `#f4f7fb` | 11.4:1 |
| Body text `#263445` on white `#ffffff` | 12.6:1 |
| Navy `#1e3a5f` on soft blue `#e5efff` | 9.2:1 |

**Testing note:** These are palette calculations, not a claim that WAVE has been run. After publishing the updated site, test each of the three page URLs with the WAVE browser tool and fix any remaining findings. Also verify the listed color pairs in the WebAIM Contrast Checker.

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
