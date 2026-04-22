import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AdminContextProvider } from "../../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContextProvider } from "../../context/AppContext";
import { DoctorContextProvider } from "../../context/DoctorContext";
import Loading from "../../components/Loading";

const Login = () => {
  const { state, setstate } = useContext(AppContextProvider);
  const nav = useNavigate();

  const { backendUrl, adminToken, setAdminToken } =
    useContext(AdminContextProvider);

  const { doctorToken, setDoctorToken } = useContext(DoctorContextProvider);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    if (adminToken) nav("/admin/dashboard");
    if (doctorToken) nav("/doctor/dashboard");
  }, [doctorToken, adminToken]);

  const submitData = async (e) => {
    e.preventDefault();

    let dataObj = {
      email,
      password,
    };

    try {
      setLoading(true);

      if (state === "Admin") {
        const { data } = await axios.post(
          backendUrl + "/api/admin/login",
          dataObj,
        );

        if (data.success) {
          setstate("Admin");
          localStorage.setItem("adminToken", data.token);
          setAdminToken(data.token);
          toast.success(data.success);
          nav("/admin/dashboard");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(
          backendUrl + "/api/doctor/login",
          dataObj,
        );

        if (data.success) {
          localStorage.setItem("doctorToken", data.token);
          setstate("Doctor");
          setDoctorToken(data.token);
          toast.success(data.success);
          nav("/doctor/dashboard");
        } else {
          toast.error(data.message);
        }
      }

      setEmail("");
      setPassword("");
    } catch (error) {
      console.log("LOGIN ERROR:", error);
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Login failed. Check network",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0b1220] px-4">
      {/* glow */}
      <div className="absolute w-[500px] h-[500px] bg-emerald-500/20 blur-[120px] top-[-150px] left-[-150px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-[120px] bottom-[-150px] right-[-150px]" />

      <div className="relative w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-3xl p-8">
          {/* HEADER */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white">{state} Portal</h1>
            <p className="text-sm text-slate-300 mt-2">
              Access your MediBook dashboard securely
            </p>
          </div>

          {/* LOADING */}
          {isLoading && (
            <div className="flex justify-center py-6">
              <Loading />
            </div>
          )}

          {/* FORM */}
          {!isLoading && (
            <form onSubmit={submitData} className="space-y-5">
              {/* EMAIL */}
              <div>
                <label className="text-sm text-slate-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 outline-none transition"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label className="text-sm text-slate-300">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 outline-none transition"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition"
              >
                Sign In
              </button>

              {/* SWITCH */}
              <div className="text-center pt-5 border-t border-white/10 text-sm text-slate-300">
                {state === "Admin" ? (
                  <p>
                    Doctor access?{" "}
                    <span
                      onClick={() => setstate("Doctor")}
                      className="text-emerald-400 font-semibold cursor-pointer hover:underline"
                    >
                      Switch
                    </span>
                  </p>
                ) : (
                  <p>
                    Admin access?{" "}
                    <span
                      onClick={() => setstate("Admin")}
                      className="text-emerald-400 font-semibold cursor-pointer hover:underline"
                    >
                      Switch
                    </span>
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
