# Building Management System Server - MVC Architecture

This project follows the **MVC (Model-View-Controller)** architectural pattern with **Simple Object approach** for better code organization, maintainability, and scalability.

## 📁 Project Structure & File Responsibilities

```
Building-Management-System-Server/
├── .env                    # Environment variables
├── .gitignore              # Git ignore rules
├── index.js                # Main server file, Express setup, port listening
├── package.json            # Dependencies, scripts, project metadata
├── vercel.json            # Deployment configuration
├── README.md              # Project documentation
├── config/                 # Configuration files
│   ├── database.js         # MongoDB connection setup, collection access
│   └── firebase.js         # Firebase Admin SDK initialization
├── Controllers/            # Business logic layer (Simple Object pattern)
│   ├── userController.js           # User operations (create, get, update role, stats)
│   ├── apartmentController.js      # Apartment CRUD operations, filtering, stats
│   ├── agreementController.js      # Rental agreement management, status updates
│   ├── announcementController.js   # Announcement create, read, delete operations
│   ├── couponController.js         # Coupon management, availability checking
│   └── paymentController.js        # Payment processing, Stripe integration
├── models/                 # Data access layer (Simple Object pattern)
│   ├── User.js             # User CRUD operations, role management, email checking
│   ├── Apartment.js        # Apartment data operations (findAll, updateStatus, getStats)
│   ├── Agreement.js        # Agreement database operations
│   ├── Announcement.js     # Announcement data management
│   ├── Coupon.js           # Coupon database operations
│   └── Payment.js          # Payment data storage & retrieval
├── routes/                 # API endpoints definition & middleware attachment
│   ├── index.js            # Main router, all routes mounting
│   ├── userRoutes.js       # User API endpoints (/api/users)
│   ├── apartmentRoutes.js  # Apartment API endpoints (/api/apartments)
│   ├── agreementRoutes.js  # Agreement API endpoints (/api/agreements)
│   ├── announcementRoutes.js # Announcement endpoints (/api/announcements)
│   ├── couponRoutes.js     # Coupon API endpoints (/api/coupons)
│   └── paymentRoutes.js    # Payment endpoints (/api/payments)
├── middleware/             # Authentication & authorization logic
│   ├── auth.js             # Firebase token verification, user authentication
│   └── roleAuth.js         # Role-based access control (admin, member, user)
└── utils/                  # Helper functions & utilities
    ├── responseHelper.js   # Consistent API response formatting (success, error, created)
    └── validation.js       # Data validation helper functions
```

## 🏗️ Architecture Overview

### **Simple Object Pattern Implementation**
This project uses **Simple Object approach** instead of classes for better performance and maintainability:

#### **Database Configuration**
- **No Database Class** - Uses simple functions with module-level state
- Direct function exports: `module.exports = { connect, getCollection, close }`
- Better memory efficiency without class instantiation

#### **Models (Data Layer)**
- Handle all database operations using simple functions
- Direct collection access in each function
- Export object with function methods: `module.exports = { create, findAll, update }`
- Located in `/models` directory

#### **Controllers (Business Logic Layer)**
- Process requests using simple async functions
- Implement business logic with responseHelper integration
- Coordinate between models and routes
- Export object with controller functions: `module.exports = { createUser, getUser }`
- Located in `/Controllers` directory

#### **Routes (Presentation Layer)**
- Define API endpoints with middleware
- Import controller functions directly
- Apply authentication and validation middleware
- Located in `/routes` directory

#### **Configuration & Utilities**
- **Config**: Database connections and external service setup
- **Middleware**: Authentication and role-based authorization
- **Utils**: Response helpers and validation functions

## 🚀 Key Features

### **Simple Object Benefits**
- **No Class Overhead** - Better memory efficiency
- **Direct Function Access** - Cleaner imports and usage
- **Easier Testing** - Individual functions can be tested independently
- **Consistent Pattern** - Same approach across models and controllers

### **Integrated Response System**
- **Standardized API Responses** using `responseHelper` utilities
- **Consistent Error Handling** across all endpoints
- **Professional Response Format** with success/error indicators

### **Clean Architecture**
- **Separation of Concerns** - Clear separation between layers
- **Centralized Configuration** - Database and services in one place
- **Modular Structure** - Easy to maintain and extend

## 📡 API Endpoints

All API endpoints are prefixed with `/api`:

### **Users**
- `POST /api/users` - Create user
- `GET /api/users/:email/role` - Get user role
- `PATCH /api/users/role/:email` - Update user role
- `GET /api/users` - Get all users
- `GET /api/users/stats` - Get user statistics

### **Apartments**
- `GET /api/apartments` - Get all apartments (with pagination)
- `PATCH /api/apartments/:id` - Update apartment status
- `GET /api/apartments/stats` - Get apartment statistics

### **Agreements**
- `POST /api/agreements` - Create agreement
- `GET /api/agreements` - Get agreements
- `PATCH /api/agreements/status/:id` - Update agreement status
- `GET /api/agreements/stats` - Get agreement statistics

### **Announcements**
- `POST /api/announcements` - Create announcement
- `GET /api/announcements` - Get all announcements
- `DELETE /api/announcements/:id` - Delete announcement
- `GET /api/announcements/stats` - Get announcement statistics

### **Coupons**
- `POST /api/coupons` - Create coupon
- `GET /api/coupons` - Get all coupons
- `DELETE /api/coupons/:id` - Delete coupon
- `PATCH /api/coupons/:id/availability` - Toggle coupon availability
- `GET /api/coupons/validate/:code` - Validate coupon
- `GET /api/coupons/stats` - Get coupon statistics

### **Payments**
- `POST /api/payments/create-payment-intent` - Create payment intent
- `POST /api/payments` - Save payment
- `GET /api/payments` - Get payment history

## 🔧 Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file with required configurations:
   ```
   DB_USER=your_mongodb_user
   DB_PASS=your_mongodb_password
   FB_SERVICE_KEY=your_firebase_service_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   PORT=5000
   ```

3. **Start the server:**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## 🔒 Security Features

- **JWT Authentication** via Firebase Admin SDK
- **Role-based Authorization** (Admin, Member, User)
- **Input Validation** and sanitization
- **CORS** protection
- **Environment variable** protection

## 🧪 Benefits of MVC Architecture

1. **Maintainability**: Code is organized and easy to understand
2. **Scalability**: Easy to add new features and endpoints
3. **Testability**: Individual components can be tested in isolation
4. **Reusability**: Common functionality is shared across modules
5. **Team Collaboration**: Different team members can work on different layers
6. **Error Handling**: Centralized error management and reporting

## 📝 Development Guidelines

1. **Models**: Keep database operations and data validation here
2. **Controllers**: Implement business logic and coordinate data flow
3. **Routes**: Define endpoints and apply appropriate middleware
4. **Middleware**: Create reusable functions for common operations
5. **Utils**: Add helper functions for common tasks

This MVC structure provides a solid foundation for building scalable and maintainable Node.js applications.