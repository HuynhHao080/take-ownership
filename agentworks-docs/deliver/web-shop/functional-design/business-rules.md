# Business Rules - web-shop

## Grades
- A = Like new, B = Light wear, C = Visible wear, Parts = For parts. Each has its own badge color in the UI.

## Battery
- Integer 0-100, required for Laptop, Phone, Tablet. Accessories have no battery (null).

## Money
- Integer VND everywhere in the backend. Formatted only in the frontend as `190.000 ₫`.

## Shipping
- Free when subtotal >= 500.000 VND; otherwise 30.000 VND. Total = subtotal + shipping. Subtotal = sum(line unit_price x quantity).

## Stock
- A line can only be bought when quantity <= stock and stock > 0. Sold-out devices cannot be added.
- Placing an order lowers the stock of every line by its quantity, atomically.
- Sold-out devices show "Sold out" in the store.

## Order creation (checkout)
- Name, phone, email, address all required; empty field = error, no order.
- (Extra, if time) phone must be exactly 10 digits starting with 0; email must look like name@domain.com.
- New order status = New. Order code shown on confirmation.
- The backend is the source of truth for prices and totals; the frontend never computes the saved total.

## Order status (admin)
- New -> Shipping -> Completed, or New -> Cancelled. (Extra, if time: changing status in admin; Cancelled returns items to stock.)

## Admin products
- Add and edit products. New product may have no photo or reuse an image from `seed/images/`.

## Sample data
- A fresh database loads `seed/seed-products.json` unchanged (10 devices). `npm run seed` resets and deletes every order.
