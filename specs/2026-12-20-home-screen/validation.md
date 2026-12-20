# Validation

- `npx tsc --noEmit` passes.
- `npx expo start` opens the app; Home, Menu, and My Bookings tabs are visible
  and selectable.
- Home shows “Silk Road Kitchen”, a photo placeholder, “Open daily
  11:00-23:00”, and both requested buttons.
- Buttons are at least 56 px high and text is at least 18 pt.
- No new dependency is added; the diff contains only Phase 1 work.
