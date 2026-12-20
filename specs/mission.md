# Mission

## Why
Silk Road Kitchen loses money every busy evening: some guests book and do not
come, and others wait too long for dishes that take an hour to cook.
The app lets guests book a table and order their dishes in advance, so the
kitchen can start cooking on time and fewer tables stay empty.

## What the app does
A mobile app where guests browse the menu, book a table, and pre-order their
dishes so the food is ready when they arrive.

## Who it serves
- **Guests** - families and older people in Tashkent. They want to see the
  menu with photos and prices, pick a time, and be sure their table is booked.
  They want big buttons and few steps.
- **Kitchen staff** - they need to see each dish and its quantity (not only
  the total price) and the time when cooking must start.
- **Manager (Aziza) and owner (Dilshod)** - the manager wants an app her
  parents can use; the owner wants fewer no-shows and fewer empty tables.

## Scope of the first version (MVP)
- Home screen with "Book a table" and "View menu"
- Menu with photos, prices in UZS and cooking time, filtered by category
  (All, Main, Salads, Drinks)
- Dish details with quantity and "Add to pre-order"
- Tapping a menu row or its "+" button opens Dish details; dishes are added
  from Dish details
- Book a table: date, time, number of guests, "Check availability"
- If a table is free, show its number; if not, suggest another time
- Pre-order screen: dishes, quantities, total in UZS, time when the kitchen
  starts cooking
- A guest can confirm a booking with an empty pre-order
- Confirm the booking and show a confirmation number (like SRK-1042)
- "My bookings": see bookings with status and cancel a booking

## Not in the first version
- Online payment
- Reviews and loyalty points
- Real server, real kitchen screen, SMS messages (the message to the kitchen
  is simulated)
- Accounts and passwords: the first version uses one demo customer
  (name and phone are stored in the `Customer` class, but the guest does not
  type them in the wireframes)
- Languages other than English
- Chef's rule from the README: a pre-order needs at least 2 hours before the
  booking time

## What success looks like
Dilshod can see the app works if, in the first 3 months:
- at least half of the Friday and Saturday bookings have a pre-order, and
- guests wait less than 15 minutes for plov (now about 40), and
- the number of no-show bookings goes down.
In the app itself: a guest can book a table with a pre-order in under
2 minutes.
