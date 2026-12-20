# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files, no server yet | Menu items and tables are written in `data/` files; enough for a first version and easy to replace later |
| Saving bookings | AsyncStorage on the phone (`@react-native-async-storage/async-storage`) | Bookings stay after the app is closed, and we need no server |
| Styling | React Native `StyleSheet` | No extra library. Brand colours: terracotta `#B5472B`, cream `#FFF8EE`, dark text `#2B2118`. Text at least 18 pt, buttons at least 56 px high, for Aziza's parents |

## Data model
The data model follows the class diagram in `docs/uml/` (names as in the photo).
- `Customer`: name, phone; `makeBooking(): Booking`
- `Table`: number, seats; `isFree(date, time): bool`
- `Booking`: date, time, guests, status (`requested | confirmed | cancelled`);
  `confirm()`, `cancel()`
- `PreOrder`: createdAt; `total(): int`, `kitchenStartTime(): Time`
- `OrderItem`: quantity; `subtotal(): int`
- `MenuItem`: name, category, price (UZS, whole number), prepTimeMin;
  `getPrice(): int`
- Associations: Customer 1 - 0..* Booking; Booking 0..* - 1 Table;
  Booking 1 (filled diamond) 0..1 PreOrder; PreOrder 1 (filled diamond) 1..*
  OrderItem; OrderItem 0..* - 1 MenuItem.
- Methods become small plain functions in `logic/` (the sequence diagram calls
  them through a `BookingService`): `findFreeTable`,
  `createBookingAndPreOrder`, `sendPreOrder` (simulated).
- Confirmation numbers look like `SRK-1042`.
- Kitchen start time = booking time minus the longest `prepTimeMin` of the
  dishes in the pre-order (plov 60 min, booking 19:00, start 18:00).

## Mock data (at least these dishes)
- Tashkent Plov - Main - 45 000 UZS - 60 min
- Achichuk Salad - Salads - 15 000 UZS - 10 min
- Shashlik (Beef) - Main - 22 000 UZS - 20 min
- Green tea - Drinks - 8 000 UZS - 5 min
- At least a few tables with different numbers of seats (table 5 exists)

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No state library (no Redux); React state and context are enough
- No UI kit (no extra component library)
- No new library without asking first (see `AGENTS.md`)
