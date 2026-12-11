import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "../styles/Layout.css";
import Footer from "./Footer";

function AppLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Navbar />
        <div className="page-content">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default AppLayout;
