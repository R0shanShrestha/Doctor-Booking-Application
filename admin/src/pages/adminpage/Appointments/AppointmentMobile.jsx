import React, { useState, useContext } from "react";
import { AdminContextProvider } from "../../../context/AdminContext";
import Loading from "../../../components/Loading";

const AppointmentMobile = ({ doc }) => {
  const { slotDateFormat, cancelAppointment } =
    useContext(AdminContextProvider);

  const [loading, setLoading] = useState(false);

  const status =
    doc.iscompleted ? "Completed" :
    doc.cancelled ? "Cancelled" :
    "Upcoming";

  const statusStyle = doc.iscompleted
    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
    : doc.cancelled
    ? "bg-red-500/10 text-red-400 border-red-500/20"
    : "bg-blue-500/10 text-blue-400 border-blue-500/20";

  return (
    <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xl space-y-4">

      {/* HEADER */}
      <div className="flex items-center justify-between">

        <span className={`text-[11px] px-2 py-1 rounded-md border ${statusStyle}`}>
          {status}
        </span>

        <span className="text-xs text-slate-400">
          {slotDateFormat(doc.slotDate)}
        </span>

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-2 gap-4">

        {/* DOCTOR */}
        <div className="flex flex-col items-center text-center gap-2">

          <img
            src={doc.docId?.image}
            className="w-12 h-12 rounded-full object-cover border border-white/10"
          />

          <div>
            <p className="text-white text-sm font-medium">
              {doc.docId?.name}
            </p>
            <p className="text-[11px] text-slate-500">
              Doctor
            </p>
            <p className="text-emerald-400 text-xs mt-1">
              Rs {doc.docId?.fee}
            </p>
          </div>

        </div>

        {/* PATIENT */}
        <div className="flex flex-col items-center text-center gap-2">

          <img
            src={doc.userId?.image}
            className="w-12 h-12 rounded-full object-cover border border-white/10"
          />

          <div>
            <p className="text-white text-sm font-medium">
              {doc.userId?.name}
            </p>
            <p className="text-[11px] text-slate-500">
              Patient
            </p>
          </div>

        </div>

      </div>

      {/* TIME */}
      <div className="text-center text-xs text-slate-400 bg-white/5 py-2 rounded-lg border border-white/10">
        {doc.slotTime}
      </div>

      {/* ACTION */}
      <div>

        {loading ? (
          <div className="flex justify-center">
            <Loading type={1} />
          </div>
        ) : doc.iscompleted ? (
          <div className="text-center text-emerald-400 text-sm font-medium">
            Completed
          </div>
        ) : doc.cancelled ? (
          <div className="text-center text-red-400 text-sm font-medium">
            Cancelled
          </div>
        ) : (
          <button
            onClick={() => cancelAppointment(doc._id, setLoading)}
            className="w-full py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition text-sm"
          >
            Cancel Appointment
          </button>
        )}

      </div>

    </div>
  );
};

export default AppointmentMobile;