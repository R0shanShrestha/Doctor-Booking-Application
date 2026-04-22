import { DoctorContextProvider } from "../../../context/DoctorContext";
import { AppContextProvider } from "../../../context/AppContext";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, User, Mail, Phone } from "lucide-react";
import Loading from "../../../components/Loading";

const Patients = () => {
  const [search, setSearch] = useState("");

  const { doctorToken, dashboard, isLoading, dashboardData } = useContext(
    DoctorContextProvider
  );

  const { settab } = useContext(AppContextProvider);
  const nav = useNavigate();

  useEffect(() => {
    if (!doctorToken) nav("/login");
  }, [doctorToken]);

  useEffect(() => {
    if (doctorToken) {
      dashboardData();
      settab("patients");
    }
  }, [doctorToken]);

  const filteredPatients =
    dashboard?.patients?.filter((p) =>
      `${p.name} ${p.email}`.toLowerCase().includes(search.toLowerCase())
    ) || [];

  return (
    <div className="w-full min-h-screen p-5 bg-[#050814] text-white">

      <div className="max-w-6xl mx-auto flex flex-col gap-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <h1 className="text-2xl md:text-3xl font-semibold text-emerald-400">
            Patients
          </h1>

          {/* SEARCH */}
          <div className="flex items-center gap-2 w-full md:w-1/3 px-3 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search patients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white placeholder:text-slate-500"
            />
          </div>

        </div>

        {/* CONTENT */}
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loading />
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="text-center text-slate-400 py-10">
            No patients found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

            {filteredPatients.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-5 flex flex-col gap-3 hover:bg-white/10 transition"
              >

                <div className="flex items-center gap-3">
                  <User className="text-emerald-400" />
                  <h2 className="font-semibold text-white truncate">
                    {item.name}
                  </h2>
                </div>

                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <Mail size={16} className="text-slate-400" />
                  <span className="truncate">{item.email}</span>
                </div>

                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <Phone size={16} className="text-slate-400" />
                  <span>{item.phone}</span>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Patients;