# Rentopiaa Backend API Documentation

## Overview

This API provides comprehensive endpoints for managing a rental property platform with the following features:
- Blog management
- FAQ management  
- Inquiry/contact form handling
- Product catalog
- Customer testimonials
- Event management
- Homepage slider content

## Base URL
```
http://localhost:4000/api
```

## Authentication
Currently, the API uses a simple approach where admin routes are identified by their endpoints. In a production environment, you should implement proper authentication middleware.

## Response Format
All API responses follow this standard format:

```json
{
  "success": true,
  "statusCode": 200,
  "data": {},
  "message": "Success message"
}
```

## Error Response Format
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "error": []
}
```

---

## 1. Blog Management

### Get All Blogs
```http
GET /blog?page=1&limit=10&search=keyword&tag=technology&author=John
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search in title and content
- `tag` (optional): Filter by tag
- `author` (optional): Filter by author

**Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "blogs": [
      {
        "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
        "title": "Sample Blog Post",
        "content": "Blog content...",
        "author": "John Doe",
        "coverImageUrl": "https://s3.amazonaws.com/bucket/image.jpg",
        "tags": ["technology", "web development"],
        "createdAt": "2023-01-01T00:00:00.000Z",
        "updatedAt": "2023-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  },
  "message": "Blogs retrieved successfully"
}
```

### Get Blog by ID
```http
GET /blog/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Create Blog (Admin)
```http
POST /blog
Content-Type: multipart/form-data
```

**Request Body:**
```json
{
  "title": "New Blog Post",
  "content": "Blog content here...",
  "author": "John Doe",
  "tags": "technology,web development,nodejs",
  "coverImageUrl": [file upload]
}
```

### Update Blog (Admin)
```http
PUT /blog/60f7b3b3b3b3b3b3b3b3b3b3b3
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated Blog Title",
  "content": "Updated content...",
  "tags": "technology,updated"
}
```

### Delete Blog (Admin)
```http
DELETE /blog/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Get All Tags
```http
GET /blog/tags
```

### Get Blogs by Tag
```http
GET /blog/tag/technology?page=1&limit=10
```

---

## 2. FAQ Management

### Get All FAQs
```http
GET /faq?page=1&limit=10&search=question
```

### Get FAQ by ID
```http
GET /faq/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Create FAQ (Admin)
```http
POST /faq
Content-Type: application/json
```

**Request Body:**
```json
{
  "question": "What is your refund policy?",
  "answer": "We offer a 30-day money-back guarantee..."
}
```

### Update FAQ (Admin)
```http
PUT /faq/60f7b3b3b3b3b3b3b3b3b3b3b3
Content-Type: application/json
```

### Delete FAQ (Admin)
```http
DELETE /faq/60f7b3b3b3b3b3b3b3b3b3b3b3
```

---

## 3. Inquiry Management

### Submit Inquiry (Public)
```http
POST /inquiry
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "General Inquiry",
  "message": "I have a question about your services..."
}
```

### Get All Inquiries (Admin)
```http
GET /inquiry?page=1&limit=10&status=pending&search=john
```

**Query Parameters:**
- `status`: Filter by status (pending, read, replied, closed)
- `search`: Search in name, email, subject

### Get Inquiry by ID (Admin)
```http
GET /inquiry/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Update Inquiry Status (Admin)
```http
PATCH /inquiry/60f7b3b3b3b3b3b3b3b3b3b3b3/status
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "replied"
}
```

### Update Inquiry (Admin)
```http
PUT /inquiry/60f7b3b3b3b3b3b3b3b3b3b3b3
Content-Type: application/json
```

### Delete Inquiry (Admin)
```http
DELETE /inquiry/60f7b3b3b3b3b3b3b3b3b3b3b3
```

---

## 4. Product Management

### Get All Products
```http
GET /product?page=1&limit=10&category=electronics&minPrice=100&maxPrice=1000&search=laptop&availability=true&sortBy=price&sortOrder=asc
```

**Query Parameters:**
- `category`: Filter by category
- `search`: Search in name and description
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter
- `availability`: Filter by availability (true/false)
- `sortBy`: Sort field (createdAt, price, rating)
- `sortOrder`: Sort order (asc/desc)

### Get Product by ID
```http
GET /product/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Create Product (Admin)
```http
POST /product
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Laptop",
  "description": "High-performance laptop for work and gaming",
  "price": 999.99,
  "category": "electronics",
  "images": ["https://example.com/image1.jpg", "https://example.com/image2.jpg"],
  "features": ["16GB RAM", "512GB SSD", "Intel i7"],
  "specifications": {
    "processor": "Intel Core i7",
    "ram": "16GB",
    "storage": "512GB SSD"
  },
  "availability": true
}
```

### Update Product (Admin)
```http
PUT /product/60f7b3b3b3b3b3b3b3b3b3b3b3
Content-Type: application/json
```

### Delete Product (Admin)
```http
DELETE /product/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Get All Categories
```http
GET /product/categories
```

### Get Products by Category
```http
GET /product/category/electronics?page=1&limit=10
```

---

## 5. Testimonial Management

### Get Active Testimonials (Public)
```http
GET /testimonial/active?limit=6
```

### Get All Testimonials (Admin)
```http
GET /testimonial?page=1&limit=10&isActive=true&minRating=4&search=john
```

### Get Testimonial by ID
```http
GET /testimonial/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Create Testimonial (Admin)
```http
POST /testimonial
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "position": "CEO",
  "company": "Tech Corp",
  "content": "Excellent service and support!",
  "rating": 5,
  "imageUrl": "https://example.com/avatar.jpg"
}
```

### Update Testimonial (Admin)
```http
PUT /testimonial/60f7b3b3b3b3b3b3b3b3b3b3b3
Content-Type: application/json
```

### Toggle Testimonial Status (Admin)
```http
PATCH /testimonial/60f7b3b3b3b3b3b3b3b3b3b3b3/toggle
```

### Delete Testimonial (Admin)
```http
DELETE /testimonial/60f7b3b3b3b3b3b3b3b3b3b3b3
```

---

## 6. Event Management

### Get All Events
```http
GET /event?page=1&limit=10&category=workshop&search=conference&isActive=true&upcoming=true&sortBy=startDate&sortOrder=asc
```

### Get Upcoming Events (Public)
```http
GET /event/upcoming?limit=6
```

### Get Event by ID
```http
GET /event/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Create Event (Admin)
```http
POST /event
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Tech Conference 2024",
  "description": "Annual technology conference",
  "startDate": "2024-06-15T09:00:00.000Z",
  "endDate": "2024-06-16T18:00:00.000Z",
  "location": "Convention Center",
  "imageUrl": "https://example.com/event.jpg",
  "organizer": "Tech Events Inc",
  "capacity": 500,
  "price": 299.99,
  "category": "conference"
}
```

### Update Event (Admin)
```http
PUT /event/60f7b3b3b3b3b3b3b3b3b3b3b3
Content-Type: application/json
```

### Toggle Event Status (Admin)
```http
PATCH /event/60f7b3b3b3b3b3b3b3b3b3b3b3/toggle
```

### Delete Event (Admin)
```http
DELETE /event/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Get All Event Categories
```http
GET /event/categories
```

### Get Events by Category
```http
GET /event/category/conference?page=1&limit=10
```

---

## 7. Slider Management

### Get Active Sliders (Public)
```http
GET /slider/active?limit=5
```

### Get All Sliders (Admin)
```http
GET /slider?page=1&limit=10&isActive=true&search=promotion
```

### Get Slider by ID
```http
GET /slider/60f7b3b3b3b3b3b3b3b3b3b3b3
```

### Create Slider (Admin)
```http
POST /slider
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Summer Sale",
  "subtitle": "Up to 50% off",
  "description": "Don't miss our biggest sale of the year",
  "imageUrl": "https://example.com/slider.jpg",
  "buttonText": "Shop Now",
  "buttonLink": "/sale",
  "order": 1
}
```

### Update Slider (Admin)
```http
PUT /slider/60f7b3b3b3b3b3b3b3b3b3b3b3
Content-Type: application/json
```

### Toggle Slider Status (Admin)
```http
PATCH /slider/60f7b3b3b3b3b3b3b3b3b3b3b3/toggle
```

### Update Slider Order (Admin)
```http
PATCH /slider/60f7b3b3b3b3b3b3b3b3b3b3b3/order
Content-Type: application/json
```

**Request Body:**
```json
{
  "order": 2
}
```

### Bulk Update Slider Orders (Admin)
```http
PATCH /slider/bulk/orders
Content-Type: application/json
```

**Request Body:**
```json
{
  "sliders": [
    { "id": "60f7b3b3b3b3b3b3b3b3b3b3b3", "order": 1 },
    { "id": "60f7b3b3b3b3b3b3b3b3b3b3b4", "order": 2 },
    { "id": "60f7b3b3b3b3b3b3b3b3b3b3b5", "order": 3 }
  ]
}
```

### Delete Slider (Admin)
```http
DELETE /slider/60f7b3b3b3b3b3b3b3b3b3b3b3
```

---

## Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error

## Pagination

All list endpoints support pagination with the following response structure:

```json
{
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "pages": 10
    }
  }
}
```

## File Upload

For endpoints that support file uploads (like blog cover images), use `multipart/form-data` content type and include the file in the request body.

## Rate Limiting

Consider implementing rate limiting for production use to prevent abuse.

## CORS

The API includes CORS support for cross-origin requests. Configure allowed origins as needed for your frontend application.
