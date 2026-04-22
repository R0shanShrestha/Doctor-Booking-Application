import React, { useEffect, useContext } from "react";
import { AdminContextProvider } from "../../../context/AdminContext";
import { AppContextProvider } from "../../../context/AppContext";
import { useNavigate } from "react-router-dom";
import AppointmentList from "./AppointmentList";
import AppointmentMobile from "./AppointmentMobile";
import Loading from "../../../components/Loading";

const Appointments = () => {
  const { settab } = useContext(AppContextProvider);
  const nav = useNavigate();
  const { appointments, getAppointments, adminToken, isLoading } =
    useContext(AdminContextProvider);

  useEffect(() => {
    if (!adminToken) nav("/login");
  }, [adminToken]);

  useEffect(() => {
    if (adminToken) {
      settab("appointment");
      getAppointments();
    }
  }, [adminToken]);

  return adminToken ? (
    <div className="min-h-screen w-full bg-[#050814] text-white px-3 sm:px-4 md:px-6 py-4">

      {/* BACKGROUND */}
      <div className="fixed w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-emerald-500/10 blur-[120px] top-[-120px] left-[-120px]" />
      <div className="fixed w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-blue-500/10 blur-[120px] bottom-[-120px] right-[-120px]" />

      {/* HEADER */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">

        <h1 className="text-lg sm:text-xl md:text-2xl font-semibold">
          Appointments
        </h1>

        <span className="text-xs sm:text-sm text-slate-400">
          Total: {appointments?.length || 0}
        </span>

      </div>

      {/* DESKTOP TABLE */}
      <div className="relative z-10 hidden md:block">

        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">

          <table className="w-full text-sm">

            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="p-4 text-left">Patient</th>
                <th className="p-4 text-left">Date & Time</th>
                <th className="p-4 text-left">Doctor</th>
                <th className="p-4 text-left">Fee</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">

              {isLoading ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center">
                    <Loading />
                  </td>
                </tr>
              ) : appointments?.length > 0 ? (
                appointments.map((doc, idx) => (
                  <AppointmentList key={idx} doc={doc} />
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-slate-400">
                    No appointments found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* MOBILE CARDS */}
      <div className="relative z-10 md:hidden flex flex-col gap-3">

        {isLoading ? (
          <Loading />
        ) : appointments?.length > 0 ? (
          appointments.map((doc, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-xl"
            >
              <AppointmentMobile doc={doc} />
            </div>
          ))
        ) : (
          <div className="text-center text-slate-400 mt-10">
            No appointments found
          </div>
        )}

      </div>

    </div>
  ) : (
    <div className="w-full h-screen flex items-center justify-center text-slate-400">
      Login Required
    </div>
  );
};

export default Appointments;