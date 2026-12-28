import { useState, useContext } from "react";
import { NavLink, Link } from "react-router";
import { AuthContext } from "../context/Auth";

export default function AdminSidebar() {
  const { user, logout } = useContext(AuthContext); // Optional: wire up logout if available in AuthContext
  const [openMenus, setOpenMenus] = useState({
    books: false,
    authors: false,
    category:false
  });

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside className="admin-sidebar">
      {/* Brand Header */}
      <div className="sidebar-header">
        <Link to="/admin" className="sidebar-brand">
          <h2>library</h2>
          <span className="admin-badge">Admin</span>
        </Link>
        {user?.name && <p className="sidebar-user-info">Signed in as {user.name}</p>}
      </div>

      {/* Navigation Sections */}
      <nav className="sidebar-nav">
        <p className="sidebar-section-label">Overview</p>
        <ul className="sidebar-menu">
          <li>
            <NavLink to="/admin" end className="sidebar-link">
              Dashboard
            </NavLink>
          </li>
        </ul>

        <p className="sidebar-section-label">Catalog Management</p>
        <ul className="sidebar-menu">
          {/* Books Section */}
          <li className="sidebar-group">
            <button
              type="button"
              className="sidebar-group-trigger"
              onClick={() => toggleMenu("books")}
            >
              <span>Books</span>
              <span className={`arrow ${openMenus.books ? "open" : ""}`}>▾</span>
            </button>
            {openMenus.books && (
              <ul className="sidebar-submenu">
                <li>
                  <NavLink to="/admin/book-list" className="sidebar-sublink">
                    Books Catalog
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/admin/create-book" className="sidebar-sublink">
                    + Create Book
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Authors Section */}
          <li className="sidebar-group">
            <button
              type="button"
              className="sidebar-group-trigger"
              onClick={() => toggleMenu("authors")}
            >
              <span>Authors</span>
              <span className={`arrow ${openMenus.authors ? "open" : ""}`}>▾</span>
            </button>
            {openMenus.authors && (
              <ul className="sidebar-submenu">
                <li>
                  <NavLink to="/admin/author-list" className="sidebar-sublink">
                    Author List
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/admin/create-author" className="sidebar-sublink">
                    + Create Author
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
           {/* Category Section */}
          <li className="sidebar-group">
            <button
              type="button"
              className="sidebar-group-trigger"
              onClick={() => toggleMenu("category")}
            >
              <span>Category</span>
              <span className={`arrow ${openMenus.category ? "open" : ""}`}>▾</span>
            </button>
            {openMenus.category && (
              <ul className="sidebar-submenu">
                <li>
                  <NavLink to="/admin/category-list" className="sidebar-sublink">
                    Category List
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/admin/create-category" className="sidebar-sublink">
                    + Create Category
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>

        <p className="sidebar-section-label">Administration</p>
        <ul className="sidebar-menu">
          <li>
            <NavLink to="/admin/orders" className="sidebar-link">
              Orders
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Footer Actions */}
      <div className="sidebar-footer">
        <Link to="/" className="sidebar-back-btn">
          ← Back to Library
        </Link>
        {logout && (
          <button type="button" onClick={logout} className="sidebar-logout-btn">
            Logout
          </button>
        )}
      </div>
    </aside>
  );
}