import React, { useState, useContext } from "react";
import { AdminContextProvider } from "../../../context/AdminContext";
import Loading from "../../../components/Loading";

const AppointmentList = ({ doc }) => {
  const [loading, setLoading] = useState(false);

  const { ageCalculator, slotDateFormat, cancelAppointment } =
    useContext(AdminContextProvider);

  return (
    <tr className="border-b border-white/5 hover:bg-white/5 transition">

      {/* PATIENT */}
      <td className="p-4">
        <div className="flex items-center gap-3">

          <img
            src={doc.userId?.image}
            className="w-8 h-8 rounded-full object-cover border border-white/10"
          />

          <div className="leading-tight">
            <p className="text-white text-sm font-medium">
              {doc.userId?.name}
            </p>
            <p className="text-[11px] text-slate-500">
              {ageCalculator(doc.userId?.dob)} yrs
            </p>
          </div>

        </div>
      </td>

      {/* DATE */}
      <td className="p-4 text-sm text-slate-300">
        <div className="flex flex-col">
          <span>{slotDateFormat(doc.slotDate)}</span>
          <span className="text-[11px] text-slate-500">
            {doc.slotTime}
          </span>
        </div>
      </td>

      {/* DOCTOR */}
      <td className="p-4">
        <div className="flex items-center gap-3">

          <img
            src={doc.docId?.image}
            className="w-8 h-8 rounded-full object-cover border border-white/10"
          />

          <div className="leading-tight">
            <p className="text-white text-sm font-medium">
              {doc.docId?.name}
            </p>
            <p className="text-[11px] text-slate-500">
              Doctor
            </p>
          </div>

        </div>
      </td>

      {/* FEE */}
      <td className="p-4 text-emerald-400 text-sm font-medium">
        Rs {doc.docId?.fee}
      </td>

      {/* STATUS + ACTION */}
      <td className="p-4">

        {loading ? (
          <Loading type={1} />
        ) : (
          <div className="flex items-center gap-2">

            {/* STATUS */}
            <span
              className={`px-2 py-1 text-[11px] rounded-md border
              ${
                doc.iscompleted
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  : doc.cancelled
                  ? "bg-red-500/10 text-red-400 border-red-500/20"
                  : "bg-blue-500/10 text-blue-400 border-blue-500/20"
              }`}
            >
              {doc.iscompleted
                ? "Completed"
                : doc.cancelled
                ? "Cancelled"
                : "Upcoming"}
            </span>

            {/* ACTION */}
            {!doc.iscompleted && !doc.cancelled && (
              <button
                onClick={() => cancelAppointment(doc._id, setLoading)}
                className="px-2 py-1 text-[11px] rounded-md bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition"
              >
                Cancel
              </button>
            )}

          </div>
        )}

      </td>

    </tr>
  );
};

export default AppointmentList;