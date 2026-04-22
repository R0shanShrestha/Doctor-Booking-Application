import React, { useContext, useState } from "react";
import { MdDelete } from "react-icons/md";
import { FcAbout } from "react-icons/fc";
import { AdminContextProvider } from "../../../context/AdminContext";
import Loading from "../../../components/Loading";

const DoctorCard = ({ doctor, infoDoc }) => {
  const { image, name, specializedIn, available, _id } = doctor;

  const [isLoading, setLoading] = useState(false);

  const { changeAvailability, delDoctorAcc } =
    useContext(AdminContextProvider);

  const stop = (e) => e.stopPropagation();

  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-400/40 transition-all duration-300">

      {/* IMAGE */}
      <div className="relative w-full h-40 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* STATUS BADGE */}
        <span className={`absolute top-2 left-2 text-[11px] px-2 py-1 rounded-full font-medium ${
          available
            ? "bg-emerald-500/20 text-emerald-300"
            : "bg-red-500/20 text-red-300"
        }`}>
          {available ? "Available" : "Busy"}
        </span>

        {/* INFO BUTTON */}
        <button
          onClick={(e) => {
            stop(e);
            infoDoc(doctor);
          }}
          className="absolute top-2 right-10 p-1.5 bg-black/40 hover:bg-black/60 rounded-full backdrop-blur"
        >
          <FcAbout size={18} />
        </button>

        {/* DELETE */}
        <button
          onClick={(e) => {
            stop(e);
            delDoctorAcc(_id, setLoading);
          }}
          className="absolute top-2 right-2 p-1.5 bg-black/40 hover:bg-red-500/30 rounded-full backdrop-blur"
        >
          {isLoading ? (
            <Loading type={1} />
          ) : (
            <MdDelete size={18} className="text-red-400" />
          )}
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-2">

        <div>
          <h3 className="text-lg font-semibold text-white">
            {name}
          </h3>

          <p className="text-sm text-slate-400">
            {specializedIn}
          </p>
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between mt-2">

          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={available}
              onChange={() => changeAvailability(_id, setLoading)}
              className="accent-emerald-500"
            />
            Availability
          </label>

          {isLoading && <Loading type={1} />}
        </div>

      </div>
    </div>
  );
};

export default DoctorCard;