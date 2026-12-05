# Business Logic Model - web-shop

## Place Order (main transaction)
1. Cart (frontend, per browser) holds product ids and quantities.
2. Checkout submits customer details + lines to the backend.
3. Backend re-reads every product, validates: field presence, stock availability, price lookup (never trusted from the client).
4. Backend computes subtotal, shipping, total, generates the order code, writes Order + OrderLines, lowers stock - all in one transaction.
5. Frontend clears the cart and shows confirmation (order code, total).
Failure at any step: no order, no stock change, an error the user sees.

## Browse / Search
- Home lists all products with photo, name, price, grade badge, battery percent (number), "Sold out" when stock = 0.
- Search: case-insensitive match on name. Filters: category, grade. (Extras, if time: sort by price or battery.)

## Cart (frontend state)
- Header shows the count of all units. Lines can change quantity or be removed. Subtotal shown; shipping and total computed by the backend endpoint the checkout uses. (Extra, if time: cart survives refresh via localStorage.)

## Admin Manage
- Products: table with grade and battery; add and edit (photo optional). Store reflects changes at once.
- Orders: newest first, with code, customer, total, status. (Extras, if time: status change, delete product with confirmation, order lookup by phone, admin overview.)
