import React, { useEffect, useContext, useState } from "react";
import DoctorCard from "./DoctorCard";
import DoctorDetail from "../../../components/DoctorDetail";
import { AdminContextProvider } from "../../../context/AdminContext";
import { DoctorContextProvider } from "../../../context/DoctorContext";
import { AppContextProvider } from "../../../context/AppContext";
import { useNavigate } from "react-router-dom";
import Loading from "../../../components/Loading";

const Doctors = () => {
  const { getAllDoctors, adminToken, Doctors: doctorList, isLoading } =
    useContext(AdminContextProvider);

  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const { doctorToken } = useContext(DoctorContextProvider);
  const { settab } = useContext(AppContextProvider);
  const nav = useNavigate();

  useEffect(() => {
    if (!adminToken) {
      nav("/login");
      return;
    }

    settab("doctors");
    getAllDoctors();
  }, [adminToken]);

  return adminToken ? (
    <div className="min-h-screen w-full bg-[#050814] text-white px-4 py-6 overflow-x-hidden">

      <div className="max-w-6xl mx-auto mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold">
          Doctors Directory
        </h1>
        <p className="text-slate-400 text-sm">
          Manage all registered doctors
        </p>
      </div>

      <div className="max-w-6xl mx-auto">

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loading />
          </div>
        ) : doctorList?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {doctorList.map((doc) => (
              <DoctorCard
                key={doc._id}
                doctor={doc}
                infoDoc={setSelectedDoctor}
              />
            ))}
          </div>
        ) : (
          <div className="text-center text-slate-400 mt-20">
            No doctors found
          </div>
        )}

      </div>

      {selectedDoctor && (
        <DoctorDetail
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
        />
      )}

    </div>
  ) : (
    <div className="h-screen flex items-center justify-center text-slate-400">
      Login Required
    </div>
  );
};

export default Doctors;