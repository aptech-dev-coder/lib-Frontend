Book Library React Frontend — Completion Guide & Checklist


1. Current Frontend Audit (Based on Project Structure)


Already Built (Needs Backend Alignment Check)

• Layouts: Client-layout.jsx, AdminLayout.jsx, AdminSidebar.jsx
• Auth UI: Login.jsx, Register.jsx, VerifyOtp.jsx, ResendOtp.jsx, ForgetPass.jsx
• Client Pages: BooksCatalog.jsx, Cart.jsx, Profile.jsx, Wishlist.jsx, Contact.jsx, About.jsx
• Admin Forms & Lists: CreateBook.jsx, AuthorList.jsx, CreateAuthor.jsx, CategoryList.jsx, CreateCategory.jsx

Incomplete, Empty, or Missing Parts

• Empty Directories: src/admin/orders/ and src/admin/users/ have zero files.
• Stub Files (~125 bytes): src/admin/books/BookList.jsx, src/admin/Dashboard.jsx, and src/pages/Notfound.jsx.
• Missing Auth Step: src/auth/ResetPass.jsx (needed to complete the ForgetPass.jsx flow).
• Missing Storefront Pages: src/pages/Home.jsx, src/pages/BookDetail.jsx, src/pages/Checkout.jsx, and src/pages/MyOrders.jsx.
• Missing Edit Flows: Update/edit functionality for Books, Authors, and Categories (either via Edit*.jsx pages or edit mode inside Create*.jsx).

2. Backend-to-Frontend Alignment Rules (Must Verify in Existing Files)

Before adding new pages, verify these exact details in your existing code so there are no runtime mismatches with your fixed backend:
1. Axios Configuration (src/api/axios.js):
	• Set baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1".
	• Set withCredentials: true so HTTP-only JWT cookies are automatically sent with every request.
	• Add a response interceptor that redirects to /login when a 401 Unauthorized response is received.
2. Auth Context (src/context/Auth.jsx):
	• Fetch current user on app mount from GET /api/v1/me (which now returns { success: true, user: { id, email, username, role } }).
	• Guard admin routes (/admin/*) so non-admin users (user.role !== 'admin') are redirected away.
3. Catalog Field Names (CreateBook.jsx & BooksCatalog.jsx):
	• Send author_id and category_id (not author or category) when creating/updating books via FormData.
	• Read paginated responses from GET /api/v1/book using { books, currentPage, totalBook, totalPage }.
4. Cart Field Names (Cart.jsx):
	• GET /api/v1/cart returns { success, carts, totalItems, totalAmount } where each item has item.book_id populated (name, price, image).
	• Quantity updates use PUT /api/v1/cart/:id with { quantity }, and item removal uses DELETE /api/v1/cart/:id.
5. Auth Endpoints (Login.jsx, Register.jsx, VerifyOtp.jsx, ForgetPass.jsx):
	• Logout must use POST /api/v1/auth/logout (updated from GET).
	• Password reset uses POST /api/v1/auth/forgot-password followed by POST /api/v1/auth/reset-password ({ email, otp, newPassword }).

3. Step-by-Step Build Plan for Remaining Frontend Work


Phase 1: Core Infrastructure & Auth Completion

1. Update src/api/axios.js & src/context/Auth.jsx: Ensure withCredentials: true, /api/v1/me session hydration, and role-based route protection (ProtectedRoute & AdminRoute).
2. Create src/auth/ResetPass.jsx:
	• Form fields: email (pre-filled via location.state?.email from ForgetPass.jsx), otp (6-digit code), and newPassword (min 6 chars).
	• Submits to POST /api/v1/auth/reset-password and redirects to /login on success.

Phase 2: Complete Client Storefront & Order Flow

3. Create src/pages/Home.jsx:
	• Hero banner (using src/assets/hero.png), featured categories strip (GET /api/v1/category), and latest books grid (GET /api/v1/book?limit=8).
4. Create src/pages/BookDetail.jsx (/book/:id):
	• Fetches GET /api/v1/book/:id, displays cover image, title, populated author bio/name, category, price, description, Add to Cart button (POST /api/v1/cart), and Add to Wishlist button.
5. Wire src/pages/Checkout.jsx & src/pages/MyOrders.jsx:
	• Add a "Proceed to Checkout" button inside Cart.jsx navigating to /checkout.
	• Connect Checkout.jsx (POST /api/v1/order/checkout) and MyOrders.jsx (GET /api/v1/order/my-orders + PUT /api/v1/order/:id/cancel).
	• Add a "My Orders" link inside Client-layout.jsx navbar and Profile.jsx.
6. Polish src/pages/Notfound.jsx:
	• Add a clean 404 message with a button back to / (Home).

Phase 3: Complete Admin Panel

7. Build src/admin/books/BookList.jsx:
	• Table listing all books (GET /api/v1/book) with cover thumbnail, title, author, category, price, search bar, pagination controls, Edit button, and Delete button (DELETE /api/v1/book/:id).
8. Add Edit Mode for Books, Authors & Categories:
	• Either reuse CreateBook.jsx, CreateAuthor.jsx, and CreateCategory.jsx when an :id route param is present (PUT /api/v1/book/:id, etc.) or create EditBook.jsx, EditAuthor.jsx, and EditCategory.jsx.
9. Build src/admin/orders/OrderList.jsx:
	• Fetch all store orders via GET /api/v1/order/admin/all.
	• Include a status filter (all, pending, confirmed, shipped, delivered, cancelled) and a dropdown/action button calling PUT /api/v1/order/admin/:id/status to update orderStatus and paymentStatus.
10. Build src/admin/users/UserList.jsx (Requires 2 Small Backend Admin Endpoints):
	• Display registered users, roles (admin / user), verification status (isVerified), and role toggle/delete actions.
11. Build src/admin/Dashboard.jsx:
	• Summary cards showing Total Books, Total Categories, Total Authors, Total Orders, Total Revenue, and a Recent Orders quick table.
12. Update src/layout/AdminSidebar.jsx & src/App.jsx:
	• Ensure sidebar links match all admin routes (/admin, /admin/books, /admin/authors, /admin/categories, /admin/orders, /admin/users).

4. Master Completion Checklist


Core & Auth

• [x] src/api/axios.js configured with baseURL and withCredentials: true
• [x] src/context/Auth.jsx loads user via GET /api/v1/me and handles login/logout (POST /api/v1/auth/logout)
• [x] AdminRoute protection is active in src/layout/AdminLayout.jsx
• [x] General ProtectedRoute wrapper guards profile, wishlist, cart, and client order routes
• [x] src/auth/ForgetPass.jsx sends the OTP request and redirects to /reset-password with email state
• [x] src/auth/ResetPassword.jsx is created and wired to POST /api/v1/auth/reset-password

Client Storefront

• [x] The landing page in src/App.jsx loads live hero categories and featured books
• [x] src/pages/BooksCatalog.jsx connects search, category/author filters, price filters, sorting, and pagination
• [x] src/pages/BookDetail.jsx is implemented at /books/:id with cart and wishlist actions
• [x] src/pages/Cart.jsx connects to GET, PUT /:id, and DELETE /:id cart endpoints
• [x] Checkout is implemented as a modal inside src/pages/Cart.jsx; no separate /checkout route exists
• [x] src/pages/MyOrders.jsx is routed at /my-orders
• [x] src/pages/Profile.jsx displays the authenticated user, live cart/wishlist/order counts, and recent orders
• [x] src/pages/Contact.jsx is wired to POST /api/v1/contact/contact-us
• [x] src/pages/Notfound.jsx displays a 404 page with navigation back home

Admin Dashboard

• [x] src/admin/Dashboard.jsx displays live total counts for books, authors, categories, and orders
• [x] Revenue totals and a recent-orders table are implemented
• [x] src/admin/books/BookList.jsx has search, pagination, edit, and delete
• [x] src/admin/books/CreateBook.jsx sends author_id and category_id
• [x] src/admin/books/EditBook.jsx supports book updates
• [x] src/admin/authors/AuthorList.jsx and src/admin/authors/CreateAuthor.jsx support create, edit, and delete
• [x] src/admin/category/CategoryList.jsx and src/admin/category/CreateCategory.jsx support create, edit, and delete
• [x] src/admin/orders/OrdersAdmin.jsx has status filtering and order/payment status updates
• [ ] src/admin/users/UserList.jsx is not implemented because no user-management backend route exists
• [x] src/layout/AdminSidebar.jsx links to the available admin pages