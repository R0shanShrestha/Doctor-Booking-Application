import { BookText, BookUserIcon } from "lucide-react";
import React, { useContext, useEffect } from "react";
import { FaUserDoctor, FaUserInjured } from "react-icons/fa6";
import AppointmentCard from "../Appointments/AppointmentCard";
import { AdminContextProvider } from "../../../context/AdminContext";
import { AppContextProvider } from "../../../context/AppContext";
import { useNavigate } from "react-router-dom";
import Loading from "../../../components/Loading";

const DashboardItems = () => {
  const {
    adminDashboardDetails,
    DashboardDetails,
    slotDateFormat,
    adminToken,
    isLoading,
  } = useContext(AdminContextProvider);

  const { settab } = useContext(AppContextProvider);
  const nav = useNavigate();

  useEffect(() => {
    if (!adminToken) {
      nav("/login");
    }
  }, [adminToken]);

  useEffect(() => {
    if (adminToken) {
      settab("dashboard");
      adminDashboardDetails();
    }
  }, [adminToken]);

  return adminToken ? (
    <div className="min-h-screen w-full bg-[#050814] text-white p-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-emerald-500/10 blur-[140px] top-[-200px] left-[-200px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[140px] bottom-[-200px] right-[-200px]" />

      <div className="relative z-10 space-y-8">

        {/* TOP CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Doctors */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:scale-[1.02] transition">
            <div className="flex justify-between items-center">
              <FaUserDoctor className="text-3xl text-emerald-400" />
              <span className="text-xs text-slate-400">Total</span>
            </div>
            <p className="text-slate-400 mt-4 text-sm">Doctors</p>
            <h2 className="text-3xl font-bold mt-1">
              {isLoading ? <Loading type={1} /> : DashboardDetails.totalDoctors || 0}
            </h2>
          </div>

          {/* Appointments */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:scale-[1.02] transition">
            <div className="flex justify-between items-center">
              <BookUserIcon className="text-3xl text-blue-400" />
              <span className="text-xs text-slate-400">Total</span>
            </div>
            <p className="text-slate-400 mt-4 text-sm">Appointments</p>
            <h2 className="text-3xl font-bold mt-1">
              {isLoading ? <Loading type={1} /> : DashboardDetails.totalAppointment || 0}
            </h2>
          </div>

          {/* Patients */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:scale-[1.02] transition">
            <div className="flex justify-between items-center">
              <FaUserInjured className="text-3xl text-pink-400" />
              <span className="text-xs text-slate-400">Total</span>
            </div>
            <p className="text-slate-400 mt-4 text-sm">Patients</p>
            <h2 className="text-3xl font-bold mt-1">
              {isLoading ? <Loading type={1} /> : DashboardDetails.totalUsers || 0}
            </h2>
          </div>

        </div>

        {/* LATEST APPOINTMENTS */}
        <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 shadow-lg">

          <div className="flex items-center gap-3 mb-6">
            <BookText size={26} className="text-emerald-400" />
            <h2 className="text-lg font-semibold">Latest Appointments</h2>
          </div>

          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-2">

            {isLoading ? (
              <Loading />
            ) : DashboardDetails?.latestAppointments?.length > 0 ? (
              DashboardDetails.latestAppointments.map((details, idx) => (
                <div
                  key={idx}
                  className="bg-black/20 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition"
                >
                  <AppointmentCard
                    data={details}
                    slotDateFormat={slotDateFormat}
                  />
                </div>
              ))
            ) : (
              <div className="text-center text-slate-400 py-10">
                No recent appointments
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  ) : (
    <div className="w-full h-screen flex items-center justify-center text-slate-400">
      Login Required
    </div>
  );
};

export default DashboardItems;