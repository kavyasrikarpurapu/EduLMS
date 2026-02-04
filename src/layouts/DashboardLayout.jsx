import { Outlet } from "react-router-dom";
import Navbar from "../components/WelcomeNav";
export default function DashboardLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
