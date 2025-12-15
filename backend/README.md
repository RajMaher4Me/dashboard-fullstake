# Inventory Dashboard Backend

NestJS backend API for the Inventory Dashboard application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start MongoDB (make sure MongoDB is running on localhost:27017)

3. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3001/api`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product
- `GET /api/products/:id` - Get product by ID
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/products/seed` - Seed initial products

## Environment Variables

Create a `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/inventory-dashboard
JWT_SECRET=key4authsecret123
PORT=3001
```