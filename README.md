# Bepay Backend

This is a Node.js backend project using Express and Mongoose.

## Features

- Two collections: Orders and Users
- Aggregation pipeline using $lookup to fetch all orders with user details
- REST API endpoint: `/orders` (GET)

## Setup

1. Install dependencies:
   ```pwsh
   npm install
   ```
2. Start MongoDB locally (default: mongodb://localhost:27017/bepay)
3. Run the server:
   ```pwsh
   npm start
   ```

## API

- `GET /orders`: Returns all orders with user details using aggregation pipeline.
