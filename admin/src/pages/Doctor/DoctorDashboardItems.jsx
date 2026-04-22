import React, { useContext, useEffect } from "react";
import { Calendar, User, Clock, CheckCircle } from "lucide-react";
import { DoctorContextProvider } from "../../context/DoctorContext";
import { useNavigate } from "react-router-dom";
import { images } from "../../constant";
import AppointmentCard from "./Appointment/AppointmentCard";
import Loading from "../../components/Loading";

const DoctorDashboardItems = () => {
  const { doctorToken, dashboard, dashboardData, isLoading } = useContext(
    DoctorContextProvider
  );

  const nav = useNavigate();

  useEffect(() => {
    if (!doctorToken) nav("/login");
  }, [doctorToken]);

  useEffect(() => {
    if (doctorToken) dashboardData();
  }, [doctorToken]);

  const statCard = (icon, title, value, color) => (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col gap-2 hover:bg-white/10 transition">

      <div className={`text-${color}-400`}>
        {icon}
      </div>

      <h3 className="text-xs text-slate-400">{title}</h3>

      {isLoading ? (
        <Loading type={1} />
      ) : (
        <p className="text-xl font-semibold text-white">
          {value || 0}
        </p>
      )}

    </div>
  );

  return (
    <div className="flex flex-col gap-6 w-full">

      {/* STATS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">

        {statCard(
          <Calendar />,
          "Today's Appointments",
          dashboard?.totalAppoint,
          "emerald"
        )}

        {statCard(
          <CheckCircle />,
          "Completed",
          dashboard?.CompletedAppointments,
          "blue"
        )}

        {statCard(
          <User />,
          "Total Patients",
          dashboard?.totalPatients,
          "purple"
        )}

        {statCard(
          <Clock />,
          "Earnings",
          dashboard?.earnings,
          "yellow"
        )}

      </div>

      {/* LATEST APPOINTMENTS */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-4 flex flex-col w-full">

        <h2 className="text-emerald-400 font-semibold text-lg mb-4">
          Latest Appointments
        </h2>

        <div className="flex flex-col gap-3 max-h-[420px] overflow-y-auto pr-1">

          {isLoading ? (
            <div className="flex justify-center py-10">
              <img
                src={images.loading}
                className="max-w-[180px] opacity-80"
              />
            </div>
          ) : dashboard?.latestAppoint?.length > 0 ? (
            dashboard.latestAppoint.map((appointment, idx) => (
              <AppointmentCard
                key={idx}
                appointment={appointment}
              />
            ))
          ) : (
            <div className="text-center text-slate-400 py-6 text-sm">
              No Appointments yet
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default DoctorDashboardItems;