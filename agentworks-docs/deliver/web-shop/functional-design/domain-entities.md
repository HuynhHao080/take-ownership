# Domain Entities - web-shop

## Product
- id, name (Vietnamese), category (Laptop, Phone, Tablet, Accessory), grade (A, B, C, Parts), battery (0-100 or null for accessories), price (integer VND), stock (integer), description, image (path relative to `seed/` or null)

## Order
- id, code (short human-readable, unique), customer_name, phone, email, address, status (New, Shipping, Completed, Cancelled), created_at, shipping_fee (VND), total (VND)

## OrderLine
- id, order_id -> Order, product_id -> Product, product_name + unit_price captured at purchase time, quantity

## Relations
- Order 1-n OrderLine; OrderLine n-1 Product
- OrderLine keeps a snapshot of name and unit price so later product edits or deletion never change past orders.
