# Rentopiaa Backend API

A comprehensive Node.js backend API built with Express, TypeScript, and MongoDB for managing blog, FAQ, inquiry, product, testimonial, event, and slider content.

## Features

- **Blog Management**: Create, read, update, delete blog posts with tags and search functionality
- **FAQ Management**: Manage frequently asked questions with search capabilities
- **Inquiry Management**: Handle contact form submissions with status tracking
- **Product Management**: Complete product catalog with categories, filtering, and search
- **Testimonial Management**: Customer reviews and feedback system
- **Event Management**: Event scheduling and management with categories
- **Slider Management**: Homepage carousel/slider content management
- **File Upload**: AWS S3 integration for image uploads
- **Pagination**: Built-in pagination for all list endpoints
- **Search & Filtering**: Advanced search and filtering capabilities
- **Error Handling**: Comprehensive error handling and validation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **File Storage**: AWS S3
- **Authentication**: Passport.js (Google OAuth ready)
- **Email**: Nodemailer
- **Validation**: Express Validator

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rentopiaa-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment files:
```bash
# .env.local for development
PORT=4000
DB_URI=mongodb://localhost:27017/rentopiaa
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=your_aws_region
AWS_BUCKET_NAME=your_s3_bucket_name
```

4. Run the development server:
```bash
npm run dev
```

## API Endpoints

### Base URL: `http://localhost:4000/api`

### Blog Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/blog` | Get all blogs with pagination and search |
| GET | `/blog/tags` | Get all blog tags |
| GET | `/blog/tag/:tag` | Get blogs by specific tag |
| GET | `/blog/:id` | Get single blog by ID |
| POST | `/blog` | Create new blog (Admin) |
| PUT | `/blog/:id` | Update blog (Admin) |
| DELETE | `/blog/:id` | Delete blog (Admin) |

**Query Parameters for GET /blog:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `tag`: Filter by tag
- `search`: Search in title and content
- `author`: Filter by author

### FAQ Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/faq` | Get all FAQs with pagination and search |
| GET | `/faq/:id` | Get single FAQ by ID |
| POST | `/faq` | Create new FAQ (Admin) |
| PUT | `/faq/:id` | Update FAQ (Admin) |
| DELETE | `/faq/:id` | Delete FAQ (Admin) |

**Query Parameters for GET /faq:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `search`: Search in question and answer

### Inquiry Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/inquiry` | Submit new inquiry (Public) |
| GET | `/inquiry` | Get all inquiries (Admin) |
| GET | `/inquiry/:id` | Get single inquiry (Admin) |
| PUT | `/inquiry/:id` | Update inquiry (Admin) |
| PATCH | `/inquiry/:id/status` | Update inquiry status (Admin) |
| DELETE | `/inquiry/:id` | Delete inquiry (Admin) |

**Query Parameters for GET /inquiry:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `status`: Filter by status (pending, read, replied, closed)
- `search`: Search in name, email, and subject

### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/product` | Get all products with filtering |
| GET | `/product/categories` | Get all product categories |
| GET | `/product/category/:category` | Get products by category |
| GET | `/product/:id` | Get single product by ID |
| POST | `/product` | Create new product (Admin) |
| PUT | `/product/:id` | Update product (Admin) |
| DELETE | `/product/:id` | Delete product (Admin) |

**Query Parameters for GET /product:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `category`: Filter by category
- `search`: Search in name and description
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter
- `availability`: Filter by availability (true/false)
- `sortBy`: Sort field (createdAt, price, rating)
- `sortOrder`: Sort order (asc/desc)

### Testimonial Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/testimonial/active` | Get active testimonials (Public) |
| GET | `/testimonial/:id` | Get single testimonial (Public) |
| GET | `/testimonial` | Get all testimonials (Admin) |
| POST | `/testimonial` | Create new testimonial (Admin) |
| PUT | `/testimonial/:id` | Update testimonial (Admin) |
| PATCH | `/testimonial/:id/toggle` | Toggle testimonial status (Admin) |
| DELETE | `/testimonial/:id` | Delete testimonial (Admin) |

**Query Parameters for GET /testimonial:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `isActive`: Filter by active status (true/false)
- `minRating`: Minimum rating filter
- `search`: Search in name, content, and company

### Event Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/event` | Get all events with filtering |
| GET | `/event/upcoming` | Get upcoming events (Public) |
| GET | `/event/categories` | Get all event categories |
| GET | `/event/category/:category` | Get events by category |
| GET | `/event/:id` | Get single event by ID |
| POST | `/event` | Create new event (Admin) |
| PUT | `/event/:id` | Update event (Admin) |
| PATCH | `/event/:id/toggle` | Toggle event status (Admin) |
| DELETE | `/event/:id` | Delete event (Admin) |

**Query Parameters for GET /event:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `category`: Filter by category
- `search`: Search in title, description, location, organizer
- `isActive`: Filter by active status (true/false)
- `upcoming`: Filter upcoming events (true)
- `sortBy`: Sort field (startDate, createdAt)
- `sortOrder`: Sort order (asc/desc)

### Slider Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/slider/active` | Get active sliders (Public) |
| GET | `/slider/:id` | Get single slider (Public) |
| GET | `/slider` | Get all sliders (Admin) |
| POST | `/slider` | Create new slider (Admin) |
| PUT | `/slider/:id` | Update slider (Admin) |
| PATCH | `/slider/:id/toggle` | Toggle slider status (Admin) |
| PATCH | `/slider/:id/order` | Update slider order (Admin) |
| PATCH | `/slider/bulk/orders` | Bulk update slider orders (Admin) |
| DELETE | `/slider/:id` | Delete slider (Admin) |

**Query Parameters for GET /slider:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `isActive`: Filter by active status (true/false)
- `search`: Search in title, subtitle, and description

## Request/Response Examples

### Create Blog Post
```json
POST /api/blog
Content-Type: multipart/form-data

{
  "title": "Sample Blog Post",
  "content": "This is the blog content...",
  "author": "John Doe",
  "tags": "technology,web development",
  "coverImageUrl": [file upload]
}

Response:
{
  "success": true,
  "statusCode": 201,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "title": "Sample Blog Post",
    "content": "This is the blog content...",
    "author": "John Doe",
    "tags": ["technology", "web development"],
    "coverImageUrl": "https://s3.amazonaws.com/bucket/image.jpg",
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z"
  },
  "message": "Blog created successfully"
}
```

### Submit Inquiry
```json
POST /api/inquiry
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "General Inquiry",
  "message": "I have a question about your services..."
}

Response:
{
  "success": true,
  "statusCode": 201,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "subject": "General Inquiry",
    "message": "I have a question about your services...",
    "status": "pending",
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z"
  },
  "message": "Inquiry submitted successfully"
}
```

## Error Handling

The API uses standardized error responses:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation error message",
  "error": []
}
```

## Environment Variables

Create the following environment files:

### .env.local (Development)
```env
NODE_ENV=local
PORT=4000
DB_URI=mongodb://localhost:27017/rentopiaa
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=your_s3_bucket_name
```

### .env.production (Production)
```env
NODE_ENV=production
PORT=4000
DB_URI=your_mongodb_atlas_uri
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=your_s3_bucket_name
```

## Scripts

- `npm run dev`: Start development server with nodemon
- `npm run build`: Build TypeScript to JavaScript
- `npm run build:start`: Build and start production server
- `npm run bun:start`: Start with Bun runtime
- `npm run prod:build`: Production build with Bun

## Database Schema

The application includes the following MongoDB collections:
- `blogs`: Blog posts with tags and content
- `faqs`: Frequently asked questions
- `inquiries`: Contact form submissions
- `products`: Product catalog with categories
- `testimonials`: Customer reviews and feedback
- `events`: Event management with scheduling
- `sliders`: Homepage carousel content

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
