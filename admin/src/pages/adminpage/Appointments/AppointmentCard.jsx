import React, { useState, useContext } from "react";
import { AdminContextProvider } from "../../../context/AdminContext";
import Loading from "../../../components/Loading";

const AppointmentCard = ({ data, slotDateFormat }) => {
  const [loading, setLoading] = useState(false);
  const { cancelAppointment, ageCalculator } = useContext(AdminContextProvider);

  const status = data.iscompleted
    ? { text: "Done", style: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" }
    : data.cancelled
    ? { text: "Cancelled", style: "bg-red-500/10 text-red-400 border-red-500/20" }
    : { text: "Active", style: "bg-blue-500/10 text-blue-400 border-blue-500/20" };

  return (
    <>
      {/* DESKTOP ROW */}
      <div className="hidden lg:flex items-center justify-between w-full bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-xl px-5 py-4">

        {/* Patient */}
        <div className="flex items-center gap-3 w-[22%] min-w-0">
          <img
            src={data.userId?.image}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />

          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">
              {data.userId?.name}
            </p>
            <p className="text-xs text-slate-400">
              {ageCalculator(data.userId?.dob)} yrs
            </p>
          </div>
        </div>

        {/* Date */}
        <div className="w-[18%] text-sm text-slate-300">
          {slotDateFormat(data.slotDate)}
        </div>

        {/* Time */}
        <div className="w-[12%] text-sm text-slate-300">
          {data.slotTime}
        </div>

        {/* Doctor */}
        <div className="flex items-center gap-3 w-[22%] min-w-0">
          <img
            src={data.docId?.image}
            className="w-9 h-9 rounded-full object-cover"
          />
          <p className="text-white text-sm truncate">
            {data.docId?.name}
          </p>
        </div>

        {/* Fee */}
        <div className="w-[10%] text-emerald-400 font-medium text-sm">
          Rs {data.docId?.fee}
        </div>

        {/* Status */}
        <div className="w-[12%]">
          <span className={`px-3 py-1 text-xs rounded-full border ${status.style}`}>
            {status.text}
          </span>
        </div>

        {/* Action */}
        <div className="w-[12%] flex justify-end">
          {loading ? (
            <Loading type={1} />
          ) : (
            !data.iscompleted && !data.cancelled && (
              <button
                onClick={() => cancelAppointment(data._id, setLoading)}
                className="px-3 py-1 text-xs rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20"
              >
                Cancel
              </button>
            )
          )}
        </div>
      </div>

      {/* MOBILE */}
      <div className="lg:hidden bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">

        <div className="flex justify-between items-center">
          <p className="text-white font-medium">
            {data.userId?.name}
          </p>

          <span className={`px-2 py-1 text-xs rounded-full border ${status.style}`}>
            {status.text}
          </span>
        </div>

        <p className="text-xs text-slate-400">
          {ageCalculator(data.userId?.dob)} yrs
        </p>

        <div className="flex justify-between text-sm text-slate-300">
          <span>{slotDateFormat(data.slotDate)}</span>
          <span>{data.slotTime}</span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-white">{data.docId?.name}</span>
          <span className="text-emerald-400">Rs {data.docId?.fee}</span>
        </div>

        {!data.iscompleted && !data.cancelled && (
          <button
            onClick={() => cancelAppointment(data._id, setLoading)}
            className="w-full py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20"
          >
            Cancel Appointment
          </button>
        )}

      </div>
    </>
  );
};

export default AppointmentCard;