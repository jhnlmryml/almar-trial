# CS Septic & Services design system

## Visual direction

Build a composed, service-first identity from the CS monogram and the ink/white logo artwork. Use confident, compact typography, clear calls to action, and septic equipment and job-site photography. The blue accent signals water and reliability; warm off-white and soft gray-green surfaces keep the system grounded. Vary the homepage composition with image-led service features, editorial splits, dark trust sections, and an asymmetric estimate panel. Use angled edges, line textures, and circular details sparingly to pace transitions. Avoid glass effects and repetitive card grids.

## Foundations

- **Typography:** Geist Sans for interface and display text; Geist Mono for occasional technical details. Use bold, tightly tracked headings with short line lengths.
- **Colors:** Ink `#151B1E`, muted text `#5A656A`, service blue `#176B84`, deep blue `#10556B`, pale blue `#E3EEF1`, warm off-white `#F5F4EF`, white `#FFFFFF`, soft gray-green `#EEF1EF`, and border `#D8DFDE`.
- **Buttons:** Primary blue with white text, secondary white with a fine neutral border, and quiet text-like controls. Keep labels short and action-oriented.
- **Container:** `max-w-content` (80rem) with 1.25rem mobile gutters, 2rem at small screens, and 2.5rem at large screens.
- **Spacing:** Use Tailwind's 4px spacing scale. Standard sections use 4rem vertical spacing on small screens and 6rem from `md` upward; compact sections use 2.5rem and 3.5rem.
- **Breakpoints:** Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. Start with the narrow layout and expand only when content needs it.
- **Accessibility:** Maintain strong text contrast, visible keyboard focus, semantic heading order, descriptive image alt text, and touch targets around 44px or larger.

## Component map

- `components/layout`: page shell, content container, and logo treatment.
- `components/sections`: homepage hero and Google review indicator, trust points, three-step process, editorial brand story, image-led services, service principles, regional map, FAQ accordion, estimate form, and closing calls to action.
- `components/ui`: reusable controls such as buttons.
- `public/brand`: official ink and white logo files.
