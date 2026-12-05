# Frontend Components - web-shop

## Pages (React Router)
- Home: product grid + search box + category/grade filters; card shows photo, name, price, grade badge, battery %, "Sold out" overlay
- Product: photo, description, price, grade + meaning, battery bar, stock, quantity picker, add to cart
- Cart: lines with quantity controls and remove; subtotal, shipping, total; go to checkout
- Checkout: form (name, phone, email, address), all required, inline errors; place order
- Confirmation: order code and total
- AdminProducts: product table (grade, battery); add / edit form
- AdminOrders: order table, newest first, code, customer, total, status

## Shared components
- Header with cart count; GradeBadge (color per grade); BatteryBar + percent number; Money (VND formatting)

## State
- Cart state in React context, kept in localStorage (survives refresh - also an extra)

## API client (`src/api.ts`)
- GET products (with search/filter params, server-side), GET product by id
- POST order (lines + customer), backend returns code, shipping, total
- Admin: POST/PUT product, GET orders, PUT order status (if built)

## Validation
- Checkout form: required fields, inline error text; phone/email format (extra, if time)
- Admin product form: name, category, grade, price, stock required; battery required unless Accessory
