# Rig Forge E-Commerce Development Roadmap

## Current Status

### ✅ Completed

-   Backend authentication (Register, Login, Refresh Rotation, Logout,
    Logout All)
-   JWT Access + Refresh Tokens
-   Refresh Session Management
-   Secure httpOnly Refresh Cookies
-   Password hashing with bcrypt
-   Zod validation
-   User model
-   Role & Permission constants
-   Authentication frontend (Login/Register/Auth Context)
-   Landing page
-   Testing setup (Vitest, Supertest, MongoDB Memory Server)
-   Super Admin seed script

### ⚠ Current Gaps

-   Frontend is still uncommitted
-   `/shop` route is missing
-   No authentication/permission middleware
-   No products, categories, cart, wishlist, orders, reviews
-   Password reset and email verification not implemented
-   Cloudinary integration not used
-   Avatar feature removed
-   No admin/vendor dashboards

------------------------------------------------------------------------

# Phase 0 --- Project Milestone

Before continuing development:

-   Commit frontend
-   Commit tests
-   Commit seed script
-   Create Git tag (example: `v0.2-auth-foundation`)

------------------------------------------------------------------------

# Phase 1 --- Authentication & Authorization

## Goals

-   requireAuth()
-   optionalAuth()
-   requirePermission()
-   (Optional) requireRole()
-   Attach authenticated user to `req.user`
-   Route protection
-   Authorization tests

------------------------------------------------------------------------

# Phase 2 --- Categories

## Backend

-   Category model
-   CRUD
-   Slug generation
-   Validation
-   Soft delete (optional)

## Frontend

-   Categories page
-   Category navigation
-   Sidebar

------------------------------------------------------------------------

# Phase 3 --- Products

## Product Fields

-   Name
-   Slug
-   SKU
-   Brand
-   Category
-   Description
-   Price
-   Discount Price
-   Stock
-   Status
-   Images
-   Thumbnail
-   Specifications
-   Rating
-   Review Count
-   Vendor
-   Timestamps

## Backend

-   CRUD
-   Filtering
-   Sorting
-   Search
-   Pagination

## Frontend

-   Product cards
-   Product page
-   Gallery

------------------------------------------------------------------------

# Phase 4 --- Shop

Pages

-   Home
-   Shop
-   Category
-   Product Details

Features

-   Search
-   Filters
-   Sorting
-   Pagination
-   Responsive UI

------------------------------------------------------------------------

# Phase 5 --- Cart

Backend - Get Cart - Add Item - Update Quantity - Remove Item - Clear
Cart - Stock Validation

Frontend - Cart Page - Quantity Controls - Price Summary

------------------------------------------------------------------------

# Phase 6 --- User Addresses

-   Multiple addresses
-   Default address
-   Recipient
-   Phone
-   Country
-   City
-   Street
-   Building
-   Floor
-   Apartment
-   Postal Code

------------------------------------------------------------------------

# Phase 7 --- Checkout

Flow

Cart → Address → Payment → Order Review → Confirmation

------------------------------------------------------------------------

# Phase 8 --- Orders

Customer - Order history - Order details - Cancel order

Admin - Update status - Manage orders

Vendor - View own orders

------------------------------------------------------------------------

# Phase 9 --- Payments

Methods

-   Cash on Delivery
-   Mock Card Payment

Features

-   Payment status
-   Refund status

------------------------------------------------------------------------

# Phase 10 --- Vendor Portal

-   Vendor login
-   Dashboard
-   Product management
-   Inventory
-   Sales overview
-   Vendor order management

------------------------------------------------------------------------

# Phase 11 --- Admin Dashboard

-   Dashboard
-   User Management
-   Vendor Management
-   Category Management
-   Product Management
-   Order Management
-   Reports / Analytics

------------------------------------------------------------------------

# Phase 12 --- Reviews

-   Create
-   Edit
-   Delete
-   Rating aggregation

------------------------------------------------------------------------

# Phase 13 --- Wishlist

-   Add
-   Remove
-   List

------------------------------------------------------------------------

# Phase 14 --- Media Management

Cloudinary integration

-   Product images
-   Category images
-   Vendor logos (optional)

------------------------------------------------------------------------

# Phase 15 --- Email Features

-   Email Verification
-   Password Reset
-   Welcome Email
-   Order Confirmation

------------------------------------------------------------------------

# Phase 16 --- Search & Inventory

Search - Keyword - Brand - Category - Price Range - Availability -
Sorting

Inventory - Reduce stock after purchase - Automatically mark
OUT_OF_STOCK

------------------------------------------------------------------------

# Phase 17 --- Notifications

-   Order placed
-   Order shipped
-   Order delivered
-   Account updates

------------------------------------------------------------------------

# Phase 18 --- Performance & Security

-   Helmet
-   Rate Limiting
-   Compression
-   Logging
-   Request IDs
-   Audit Logs
-   Database Indexes
-   Input Sanitization

------------------------------------------------------------------------

# Phase 19 --- Testing

Unit Tests - Services - Utilities

Integration Tests - Auth - Categories - Products - Cart - Orders -
Permissions

End-to-End - Register - Login - Browse - Checkout

------------------------------------------------------------------------

# Phase 20 --- Deployment

Backend - Docker - Railway/Render

Frontend - Vercel

Database - MongoDB Atlas

CI/CD - GitHub Actions - Automated Testing - Automated Deployment

------------------------------------------------------------------------

# Final Polish

-   SEO
-   Accessibility
-   Skeleton Loaders
-   Error Pages
-   Empty States
-   Analytics
-   Cyberpunk UI Refinement
-   Documentation
