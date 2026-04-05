# REQUIREMENTS

## API Routes

### Users

- `POST /users` - Create a user and return JWT token.
- `POST /users/authenticate` - Authenticate user and return JWT token.
- `GET /users` - Get all users (token required).
- `GET /users/:id` - Get one user by id (token required).
- `PUT /users/:id` - Update user name fields (token required).
- `DELETE /users/:id` - Delete a user (token required).

### Products

- `GET /products` - Get all products.
- `GET /products/:id` - Get one product by id.
- `POST /products` - Create product (token required).
- `PUT /products/:id` - Update product fields (token required).
- `DELETE /products/:id` - Delete a product (token required).

### Orders

- `POST /orders` - Create an order (token required).
- `GET /orders/:id` - Get one order by id (token required).
- `GET /orders/user/:userId` - Get current(active) orders for a user (token required).
- `PUT /orders/:id/status` - Update an order status (token required).
- `POST /orders/:id/products` - Add product to an active order (token required).
- `DELETE /orders/:id` - Delete an order (token required).

## Database Schema

### users

- `id` SERIAL PRIMARY KEY
- `first_name` VARCHAR(255) NOT NULL
- `last_name` VARCHAR(255) NOT NULL
- `password_digest` VARCHAR(255) NOT NULL

### products

- `id` SERIAL PRIMARY KEY
- `name` VARCHAR(255) NOT NULL
- `price` NUMERIC(10,2) NOT NULL
- `category` VARCHAR(255) NOT NULL

### orders

- `id` SERIAL PRIMARY KEY
- `user_id` INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
- `status` VARCHAR(20) NOT NULL DEFAULT 'active'

### order_products

- `id` SERIAL PRIMARY KEY
- `order_id` INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE
- `product_id` INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE
- `quantity` INTEGER NOT NULL
