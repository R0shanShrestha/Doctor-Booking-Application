import React, { useContext, useState } from "react";
import { DoctorContextProvider } from "../../../context/DoctorContext";
import { AppContextProvider } from "../../../context/AppContext";
import {
  Calendar,
  Clock,
  XCircle,
  CheckCircle,
  Wallet,
  CreditCard,
} from "lucide-react";
import Loading from "../../../components/Loading";

const AppointmentCard = ({ appointment }) => {
  const { slotDateFormat } = useContext(AppContextProvider);
  const { cancelAppointment, completeAppointment } = useContext(
    DoctorContextProvider
  );

  const [internalLoading, setLoading] = useState(false);

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-5 flex flex-col gap-4 hover:bg-white/10 transition">

      {/* TOP */}
      <div className="flex items-center gap-3">

        <img
          src={appointment?.userId?.image}
          alt="patient"
          className="w-12 h-12 rounded-full object-cover border border-white/10 shrink-0"
        />

        <div className="flex-1 min-w-0">

          <div className="flex items-center justify-between gap-2">

            <h2 className="text-white font-medium text-sm sm:text-base truncate">
              {appointment?.userId?.name}
            </h2>

            <span
              className={`text-[11px] px-2 py-1 rounded-md border whitespace-nowrap ${
                appointment?.iscompleted
                  ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
                  : appointment?.cancelled
                  ? "text-red-400 border-red-500/30 bg-red-500/10"
                  : "text-blue-400 border-blue-500/30 bg-blue-500/10"
              }`}
            >
              {appointment?.iscompleted
                ? "Done"
                : appointment?.cancelled
                ? "Cancelled"
                : "Upcoming"}
            </span>

          </div>

          <p className="text-xs text-slate-400 mt-1">
            Appointment details
          </p>

        </div>
      </div>

      {/* DETAILS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-300">

        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-emerald-400" />
          <span className="truncate">{slotDateFormat?.(appointment?.slotDate)}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock size={14} className="text-blue-400" />
          <span>{appointment?.slotTime}</span>
        </div>

        <div className="flex items-center gap-2">
          <Wallet size={14} className="text-yellow-400" />
          <span>Rs {appointment?.docId?.fee || 0}</span>
        </div>

      </div>

      {/* PAYMENT */}
      <div className="flex items-center gap-2 text-xs text-slate-300">

        <CreditCard size={14} className="text-slate-400" />
        <span>Cash Payment</span>

      </div>

      {/* ACTIONS */}
      {!appointment?.cancelled && !appointment?.iscompleted && (
        <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">

          {internalLoading ? (
            <Loading type={1} />
          ) : (
            <>
              <button
                onClick={() =>
                  cancelAppointment(appointment?._id, setLoading)
                }
                className="w-full sm:w-auto px-3 py-2 text-xs rounded-lg border border-red-500/30 text-red-400 bg-red-500/10 hover:bg-red-500/20 transition"
              >
                <XCircle size={14} className="inline mr-1" />
                Cancel
              </button>

              <button
                onClick={() =>
                  completeAppointment(appointment?._id, setLoading)
                }
                className="w-full sm:w-auto px-3 py-2 text-xs rounded-lg border border-emerald-500/30 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition"
              >
                <CheckCircle size={14} className="inline mr-1" />
                Complete
              </button>
            </>
          )}

        </div>
      )}

    </div>
  );
};

export default AppointmentCard;