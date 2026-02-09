import { Navigate } from "react-router-dom";

const AdminOnly = ({ children }) => {
  // Memeriksa token dan status admin
  const token = localStorage.getItem("token");
  const isAdmin = localStorage.getItem("is_administrator") === "1";  // Memeriksa apakah pengguna admin

  // Jika tidak ada token atau bukan admin, arahkan ke halaman login
  if (!token || !isAdmin) {
    return <Navigate to="/login" />;
  }

  // Jika ada token dan pengguna adalah admin, tampilkan komponen anak (halaman yang dilindungi)
  return children;
};

export default AdminOnly;
