import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';

import App from './App.jsx';

// Client Pages
import BooksCatalog from './pages/BooksCatalog.jsx';
import BookDetail from './pages/BookDetail.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Cart from './pages/Cart.jsx';
import Profile from './pages/Profile.jsx';

// Auth Pages
import Register from './auth/Register.jsx';
import VerifyOtp from './auth/VerifyOtp.jsx';
import Login from './auth/Login.jsx';
import ForgetPass from './auth/ForgetPass.jsx';
import ResetPassword from './auth/ResetPassword.jsx';

// Authors (and future Admin)
import AuthorList from './admin/authors/AuthorList.jsx';
import CreateAuthor from './admin/authors/CreateAuthor.jsx';
import EditAuthor from './admin/authors/EditAuthor.jsx';
import CreateBook from './admin/books/CreateBook.jsx';
import EditBook from './admin/books/EditBook.jsx';
import ResendOtp from './auth/ResendOtp.jsx';
import AdminLayout from './layout/AdminLayout.jsx';
import Dashboard from './admin/Dashboard.jsx';
import AuthContextProvider from './context/Auth.jsx';
import BookList from './admin/books/BookList.jsx';
import CreateCategory from './admin/category/CreateCategory.jsx';
import EditCategory from './admin/category/EditCategory.jsx';
import CategoryList from './admin/category/CategoryList.jsx';
import OrdersAdmin from './admin/orders/OrdersAdmin.jsx';
import MyOrders from './pages/MyOrders.jsx';
import ClientLayout from './layout/Client-layout.jsx';
import Notfound from './pages/Notfound.jsx';
import ProtectedRoute from './layout/ProtectedRoute.jsx';
// import AuthContextProvider from './context/Auth.jsx';

const rasta = createBrowserRouter([
  {
    path: '/',
    Component: ClientLayout,
    children: [
      { index: true, Component: App },
      { path: 'books', Component: BooksCatalog },
      { path: 'books/:id', Component: BookDetail },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'authors', Component: AuthorList },
      // { path: 'create-author', Component: CreateAuthor },
      { path: 'register', Component: Register },
      { path: 'verify-otp', Component: VerifyOtp },
      { path: 'login', Component: Login },
      { path: 'forget-pass', Component: ForgetPass },
      { path: 'reset-password', Component: ResetPassword },
      { path: 'resend-otp', Component: ResendOtp },
      {
        Component: ProtectedRoute,
        children: [
          { path: 'wishlist', Component: Wishlist },
          { path: 'cart', Component: Cart },
          { path: 'profile', Component: Profile },
          { path: 'my-orders', Component: MyOrders }
        ]
      }
    ]
  },
  {
    path: 'admin',
    Component: AdminLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'create-author', Component: CreateAuthor },
      { path: 'edit-author/:id', Component: EditAuthor },
      { path: 'author-list', Component: AuthorList },
      { path: 'create-book', Component: CreateBook },
      { path: 'book-list', Component: BookList },
      { path: 'edit-book/:id', Component: EditBook },
      { path: 'category-list', Component: CategoryList },
      { path: 'create-category', Component: CreateCategory },
      { path: 'edit-category/:id', Component: EditCategory },
      { path: 'orders', Component: OrdersAdmin },
    ]
  },
  {path:'**', Component:Notfound  }

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContextProvider>
      <RouterProvider router={rasta} />
    </AuthContextProvider>

  </StrictMode>
);
