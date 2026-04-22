import React, { useContext, useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Pencil,
  Calendar,
  Users,
  Briefcase,
  BookA,
  DollarSign,
} from "lucide-react";
import { DoctorContextProvider } from "../../context/DoctorContext";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContextProvider } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import Loading from "../../components/Loading";

const DoctorProfile = () => {
  const { settab } = useContext(AppContextProvider);
  const {
    getDoctorData,
    doctor,
    backendUrl,
    doctorToken,
    dashboard,
    dashboardData,
    isLoading,
  } = useContext(DoctorContextProvider);

  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  const [isUpdate, setUpdate] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [specializedIn, setSpecializedIn] = useState("");
  const [experience, setExperience] = useState("");
  const [education, setEducation] = useState("");
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");
  const [fee, setFee] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [available, setAvailable] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!doctorToken) nav("/login");
  }, [doctorToken]);

  useEffect(() => {
    if (doctorToken) {
      getDoctorData();
      dashboardData();
    }
  }, [doctorToken]);

  useEffect(() => {
    if (doctor) {
      setName(doctor.name || "");
      setEmail(doctor.email || "");
      setSpecializedIn(doctor.specializedIn || "");
      setExperience(doctor.experience || "");
      setEducation(doctor.education || "");
      setBio(doctor.bio || "");
      setPhone(doctor.phone || "");
      setFee(doctor.fee || "");
      setLine1(doctor.address?.line1 || "");
      setLine2(doctor.address?.line2 || "");
      setAvailable(doctor.available || false);
      setPreview(doctor.image || "");
    }
  }, [doctor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const frm = new FormData();

    frm.append("name", name);
    frm.append("email", email);
    frm.append("password", password);
    frm.append("specializedIn", specializedIn);
    frm.append("experience", experience);
    frm.append("education", education);
    frm.append("bio", bio);
    frm.append("phone", phone);
    frm.append("fee", fee);
    frm.append("available", available);
    frm.append("address", JSON.stringify({ line1, line2 }));
    if (image) frm.append("image", image);

    try {
      setUpdate(true);
      const { data } = await axios.post(
        backendUrl + "/api/doctor/doctor-update-profile",
        frm,
        {
          headers: {
            token: doctorToken,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorData();
        setUpdate(false);
        setOpen(false);
      } else {
        setUpdate(false);
        toast.error(data.message);
      }
    } catch (err) {
      setUpdate(false);
      toast.error(err.message);
    }
  };

  useEffect(() => {
    if (doctorToken) settab("profile");
  }, [doctorToken]);

  return isLoading ? (
    <Loading />
  ) : (
    <div className="min-h-screen bg-[#050814] text-white flex justify-center p-4">

      <div className="w-full max-w-6xl bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
          <h1 className="text-xl font-semibold">Doctor Profile</h1>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
          >
            <Pencil size={16} /> Edit
          </button>
        </div>

        {/* PROFILE TOP */}
        <div className="flex flex-col md:flex-row items-center gap-6">

          <img
            src={preview}
            className="w-36 h-36 rounded-full object-cover border border-white/10"
          />

          <div className="text-center md:text-left">
            <h2 className="text-2xl font-semibold">{name}</h2>
            <p className="text-emerald-400">{specializedIn}</p>
            <p className="text-slate-400 text-sm">{education}</p>
          </div>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">

          <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
            <Briefcase className="text-emerald-400" />
            <p className="text-slate-400 text-sm mt-2">Experience</p>
            <p>{experience}</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
            <Users className="text-blue-400" />
            <p className="text-slate-400 text-sm mt-2">Patients</p>
            <p>{dashboard?.patients?.length || 0}</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
            <Calendar className="text-yellow-400" />
            <p className="text-slate-400 text-sm mt-2">Appointments</p>
            <p>{dashboard?.CompletedAppointments || 0}</p>
          </div>

        </div>

        {/* ABOUT */}
        <div className="mt-6 bg-white/5 border border-white/10 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">About</h3>
          <p className="text-slate-300 text-sm">{bio}</p>
        </div>

      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center p-4">
          <div className="bg-[#0b1220] border border-white/10 p-6 rounded-xl w-full max-w-2xl">

            <h2 className="text-lg font-semibold mb-4">Edit Profile</h2>

            {isUpdate ? (
              <Loading />
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">

                <input className="input" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" />
                <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
                <input className="input" value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone" />
                <input className="input" value={specializedIn} onChange={(e)=>setSpecializedIn(e.target.value)} placeholder="Specialization" />

                <button className="col-span-2 bg-emerald-500 py-2 rounded-lg mt-2">
                  Save
                </button>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="col-span-2 bg-white/10 py-2 rounded-lg"
                >
                  Close
                </button>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default DoctorProfile;