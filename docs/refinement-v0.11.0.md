# Dentora v0.11.0 — Plum & Champagne

The user-approved B palette replaces the old navy/peach and v0.10 cobalt override. Global tokens live in `src/app/globals.css`: brand #704369, dark #35253C, champagne #F3CD9A, section #F1E8F0, canvas #FBF8F5, text #302737. All layout, shopping, account, footer, assistant and studio styles use shared semantic roles; product/clinical materials and semantic success/error colors remain distinct. The visual swatch page uses the same CSS tokens.

The new hero/showroom imagery matches plum and champagne. 3D lighting and stage colors use CSS tokens, while model materials and upholstery variants remain product-specific.

Text controls have one visible outside focus boundary; nested fields no longer draw an extra outline. OTP cells retain a one-pixel border and keyboard focus remains visible. Error states are preserved.

Shop filtering is local and live: categories, brands, sorting, offers and price presets/sliders update immediately; typing uses a 250 ms debounce. Invalid price drafts retain the last valid result set and display an error. Mobile and desktop share filter state; the mobile "مشاهده نتایج" control only closes the sheet. URL state is serialized via the native History API (replace, not an entry per keystroke), so reload and sharing retain valid filters. Existing mock data, cart, account, layouts and 3D fallbacks remain.
