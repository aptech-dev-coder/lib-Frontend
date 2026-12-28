import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../context/Auth";
import AdminSidebar from "./AdminSidebar"; // Adjust path as needed
import './admin.css'

const AdminLayout = () => {
  const { user, loading } = useContext(AuthContext);

  // Wait here during page refresh while /me is still fetching
  if (loading) {
    return (
      <div className="admin-loading">
        Checking session...
      </div>
    );
  }

  // Only runs AFTER /me has finished
  if (!user) {
    return <Navigate to="/login"  />;
  }

  if (user.role != "admin") {
    return <Navigate to="/"  />;
  }

  return (
    <div className="admin-wrapper">
      <AdminSidebar />
      <main className="admin-main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;