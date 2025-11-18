import DashboardPage from "@/pages/dashboard";
import { useEffect } from "react";

export default function DashboardPageExample() {
  useEffect(() => {
    localStorage.setItem("loggedInUser", "André dos Campos");
  }, []);

  return <DashboardPage />;
}
