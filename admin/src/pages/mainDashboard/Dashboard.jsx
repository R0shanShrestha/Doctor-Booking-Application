import React, { useEffect, useState, useContext } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  PlusSquareIcon,
  User2Icon,
  X,
  Menu,
} from "lucide-react";

import { Sidebar } from "../../components/Sidebar";
import { AppContextProvider } from "../../context/AppContext";
import { AdminContextProvider } from "../../context/AdminContext";
import { DoctorContextProvider } from "../../context/DoctorContext";

const Dashboard = () => {
  const { settab, tab, state, setstate } = useContext(AppContextProvider);
  const { adminToken, setAdminToken } = useContext(AdminContextProvider);
  const { doctorToken, setDoctorToken } = useContext(DoctorContextProvider);

  const nav = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (doctorToken) setstate("Doctor");
    if (adminToken) setstate("Admin");
  }, [doctorToken, adminToken]);

  const logout = () => {
    if (doctorToken) {
      setDoctorToken("");
      localStorage.removeItem("doctorToken");
    }
    if (adminToken) {
      setAdminToken("");
      localStorage.removeItem("adminToken");
    }
    nav("/");
  };

  const adminLinks = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard />, to: "/admin/dashboard" },
    { key: "appointment", label: "Appointments", icon: <Calendar />, to: "/admin/dashboard/appointment" },
    { key: "addDoctor", label: "Add Doctor", icon: <PlusSquareIcon />, to: "/admin/dashboard/add-doctor" },
    { key: "doctors", label: "Doctors", icon: <User2Icon />, to: "/admin/dashboard/doctors" },
  ];

  const doctorLinks = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard />, to: "/doctor/dashboard" },
    { key: "appointment", label: "Appointments", icon: <Calendar />, to: "/doctor/dashboard/appointment" },
    { key: "patients", label: "Patients", icon: <User2Icon />, to: "/doctor/dashboard/patients" },
    { key: "profile", label: "Profile", icon: <LayoutDashboard />, to: "/doctor/dashboard/profile" },
  ];

  const links = state === "Admin" ? adminLinks : doctorLinks;

  return (
    <div className="min-h-screen w-full bg-[#050814] text-white flex overflow-x-hidden">

      
      <div className="fixed -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/10 blur-[140px] pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] pointer-events-none" />

      {/* MOBILE TOP BAR */}
      <div className="fixed top-0 left-0 w-full h-14 flex items-center justify-between px-4 bg-[#0b1220]/90 backdrop-blur-xl border-b border-white/10 z-50 lg:hidden">
        <Link
          to={state === "Admin" ? "/admin/dashboard/" : "/doctor/dashboard/"}
          className="text-emerald-400 font-bold text-lg"
        >
          MediBook
        </Link>

        <Menu
          size={26}
          className="cursor-pointer"
          onClick={() => setMobileOpen(true)}
        />
      </div>

      {/* SIDEBAR (DESKTOP) */}
      <aside className="hidden lg:flex fixed top-0 left-0 w-64 h-screen bg-[#0b1220] border-r border-white/10 z-40">
        <Sidebar
          links={links}
          tab={tab}
          settab={settab}
          state={state}
          logout={logout}
        />
      </aside>

      {/* MOBILE SIDEBAR */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">

          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />

          <div className="absolute top-0 left-0 w-72 h-full bg-[#0b1220] border-r border-white/10 shadow-2xl flex flex-col z-50">

            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-emerald-400 font-semibold">
                MediBook
              </span>

              <X
                size={22}
                className="cursor-pointer"
                onClick={() => setMobileOpen(false)}
              />
            </div>

            <Sidebar
              links={links}
              tab={tab}
              settab={settab}
              state={state}
              logout={logout}
              closeMobile={setMobileOpen}
            />
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 w-full lg:ml-64 pt-14 lg:pt-0 min-h-screen overflow-x-hidden">

        <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-5 md:p-6">
          <Outlet />
        </div>

      </main>

    </div>
  );
};

export default Dashboard;