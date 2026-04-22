import React from "react";

const PatientCard = ({ patient }) => {
  const { img, name, age } = patient;

  return (
    <div className="w-[200px] h-fit overflow-hidden p-3 flex flex-col gap-2 cursor-pointer rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition">

      <img
        src={img}
        alt="patient"
        className="w-full h-[140px] object-cover object-top rounded-xl border border-white/10"
      />

      <div className="flex flex-col">
        <p className="font-semibold text-white truncate">{name}</p>
        <p className="text-slate-400 text-sm">
          Age: {age !== undefined ? age : "18"}
        </p>
      </div>

    </div>
  );
};

export default PatientCard;