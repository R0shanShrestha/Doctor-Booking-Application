import React, { useContext, useEffect } from "react";
import { DoctorContextProvider } from "../../context/DoctorContext";
import { AppContextProvider } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "./Appointment/AppointmentCard";
import Loading from "../../components/Loading";

const MyAppointmentPage = () => {
  const { doctorToken, getAppointments, appointments } = useContext(
    DoctorContextProvider
  );

  const { settab } = useContext(AppContextProvider);
  const nav = useNavigate();

  useEffect(() => {
    if (!doctorToken) nav("/login");
  }, [doctorToken]);

  useEffect(() => {
    if (doctorToken) {
      settab("appointment");
      getAppointments();
    }
  }, [doctorToken]);

  return (
    <div className="w-full min-h-screen px-3 sm:px-6 py-5 bg-[#050814] text-white">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-emerald-400">
          My Appointments
        </h1>
        <p className="text-sm text-slate-400">
          Manage and track your patient bookings
        </p>
      </div>

      {/* CONTENT */}
      {!appointments ? (
        <div className="flex justify-center py-10">
          <Loading />
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-center text-slate-400 py-10">
          No appointments yet.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {appointments.map((appt, idx) => (
            <AppointmentCard appointment={appt} key={idx} />
          ))}
        </div>
      )}

    </div>
  );
};

export default MyAppointmentPage;