# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own. Screens follow the wireframes in `docs/wireframes/`.

## Phase 1 - Home screen
- [ ] Remove the example code of the Expo template (`npm run reset-project`)
- [ ] Tab bar with Home, Menu and My Bookings
- [ ] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 - Menu
- [ ] Mock data for menu items, following the `MenuItem` class
- [ ] Menu screen with category buttons (All, Main, Salads, Drinks); each row
      has photo, name, price in UZS and cooking time
- [ ] Dish details screen (no tab bar): photo, name, price, prep time,
      description, quantity [-] [+], "Add to pre-order"

## Phase 3 - Book a table
- [ ] Mock data for tables, and the `Table`, `Customer` and `Booking` types
- [ ] "Book a table" screen: date, time, number of guests [-] [+]
- [ ] "Check availability" button using `isFree(date, time)` and
      `findFreeTable(date, time, guests)` (sequence diagram, steps 1-6)
- [ ] If a table is free: "Table #5 is available!" and the
      "Continue to pre-order" button
- [ ] If no table is free: message with another time to try (steps 7-8);
      tapping it goes back to "Book a table"

## Phase 4 - Pre-order
- [ ] `PreOrder` and `OrderItem` types, `total()` and `kitchenStartTime()`
- [ ] "Add to pre-order" adds the dish with its quantity (sequence diagram,
      steps 9-10); ask me how the guest gets back to the Menu and to the
      Pre-order screen
- [ ] Pre-order screen: booking summary, dishes with [-] [+], "+ Add more
      dishes", total in UZS, "Kitchen starts cooking at"
- [ ] Chef's rule: a pre-order is allowed only if the booking is at least
      2 hours from now

## Phase 5 - Confirm the booking
- [ ] "Confirm booking" creates the `Booking` (status `confirmed`) and the
      `PreOrder` (steps 11-12)
- [ ] Simulate the message to the kitchen with dishes, quantities and start
      time (step 13), for example a saved list or a log
- [ ] "Booking confirmed" screen (no tab bar): confirmation number, date and
      time, guests and table, pre-order, total, cooking start time,
      "View my bookings" and "Back to Home" (steps 14-15)
- [ ] Save bookings with AsyncStorage

## Phase 6 - My Bookings
- [ ] List of bookings: number, date, time, guests, table, status, pre-order,
      total
- [ ] "Cancel Booking" button (status becomes `cancelled`)
- [ ] Cancelled bookings stay in the list with the status "Cancelled"

## Phase 7 - Large and simple
- [ ] Check every screen: buttons at least 56 px high, text at least 18 pt
- [ ] Fix anything that is hard to read or hard to tap

Later (not planned yet): online payment, reviews, loyalty points.
