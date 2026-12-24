# Dentora v0.12.0 — Final polish

This version preserves the approved Plum & Champagne tokens, Dastkhat typography, home composition, product and account layouts, mock commerce, 3D scenes and live filter behavior.

- At 320–359px, the header logo and gaps adapt so all header actions remain accessible without horizontal overflow.
- Desktop and mobile navigation expose the current page; mobile also indicates the related shop or cart section on detail and checkout routes.
- The category disclosure closes on Escape, outside pointer interaction or selection. Escape returns focus to the disclosure summary.
- The floating assistant shortcut is omitted on the assistant page itself.
- Search trigger accessible naming includes its visible text; the desktop shortcut is included and exposed with aria-keyshortcuts. The review rating uses a valid image role with its numeric accessible label. Footer headings use level two without changing their intended visual style.
- Regression coverage includes narrow viewports, keyboard navigation, active states and search focus restoration.

No new runtime dependencies, backend integration or redesign. The OTP and shopping experience remain demonstrations. Automated accessibility checks do not constitute a full accessibility certification; WebGL hardware/driver behavior still needs local-device verification.
