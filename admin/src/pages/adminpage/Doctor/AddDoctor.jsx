import { useState, useContext, useRef, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AdminContextProvider } from "../../../context/AdminContext";
import { AppContextProvider } from "../../../context/AppContext";
import { useNavigate } from "react-router-dom";
import Loading from "../../../components/Loading";

const AddDoctor = () => {
  const { backendUrl, adminToken, setLoading, isLoading } =
    useContext(AdminContextProvider);
  const { settab } = useContext(AppContextProvider);
  const nav = useNavigate();

  useEffect(() => {
    if (!adminToken) nav("/login");
  }, [adminToken]);

  useEffect(() => {
    if (adminToken) settab("addDoctor");
  }, [adminToken]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    specializedIn: "",
    experience: "",
    bio: "",
    education: "",
    phone: "",
    fee: "",
    addressLine1: "",
    addressLine2: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onPickImage = (e) => {
    const f = e.target.files?.[0];
    if (f) {
      setImage(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();

      Object.entries(form).forEach(([k, v]) => fd.append(k, v));

      fd.append(
        "address",
        JSON.stringify({
          line1: form.addressLine1,
          line2: form.addressLine2,
        })
      );

      if (image) fd.append("image", image);

      setLoading(true);

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        fd,
        { headers: { token: adminToken } }
      );

      if (data.success) {
        toast.success("Doctor created successfully");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  return adminToken ? (
    <div className="min-h-screen w-full bg-[#050814] text-white p-4 md:p-6">

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT PANEL */}
        <div className="lg:sticky lg:top-6 h-fit space-y-5">

          {/* IMAGE CARD */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
            <h2 className="text-sm text-slate-400 mb-3">Profile Image</h2>

            <input
              ref={fileRef}
              type="file"
              onChange={onPickImage}
              className="text-sm"
            />

            {preview && (
              <img
                src={preview}
                className="w-24 h-24 mx-auto mt-4 rounded-full object-cover border border-white/20"
              />
            )}
          </div>

          {/* LIVE PREVIEW */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h3 className="text-sm text-slate-400 mb-3">Preview</h3>

            <div className="flex items-center gap-3">
              <img
                src={preview || "https://via.placeholder.com/100"}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="text-white font-medium">
                  {form.name || "Doctor Name"}
                </p>
                <p className="text-xs text-slate-400">
                  {form.specializedIn || "Specialization"}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT PANEL */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 space-y-6"
        >

          {/* BASIC */}
          <Section title="Basic Info">
            <Grid>
              <Input name="name" onChange={onChange} placeholder="Name" />
              <Input name="email" onChange={onChange} placeholder="Email" />
              <Input name="password" onChange={onChange} placeholder="Password" type="password" />
              <Input name="specializedIn" onChange={onChange} placeholder="Specialization" />
            </Grid>
          </Section>

          {/* PROFESSIONAL */}
          <Section title="Professional">
            <Grid>
              <Input name="experience" onChange={onChange} placeholder="Experience" />
              <Input name="education" onChange={onChange} placeholder="Education" />
              <Input name="phone" onChange={onChange} placeholder="Phone" />
              <Input name="fee" onChange={onChange} placeholder="Fee" />
            </Grid>
          </Section>

          {/* DETAILS */}
          <Section title="Details">
            <textarea
              name="bio"
              onChange={onChange}
              placeholder="Bio"
              className="w-full bg-white/5 border border-white/10 p-3 rounded-xl"
            />

            <Grid>
              <Input name="addressLine1" onChange={onChange} placeholder="Address 1" />
              <Input name="addressLine2" onChange={onChange} placeholder="Address 2" />
            </Grid>
          </Section>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full sticky bottom-4 bg-emerald-500 hover:bg-emerald-600 py-3 rounded-xl font-semibold"
          >
            {isLoading ? <Loading /> : "Create Doctor"}
          </button>

        </form>
      </div>
    </div>
  ) : (
    <div className="w-full h-screen flex items-center justify-center text-slate-400">
      Login Required
    </div>
  );
};

export default AddDoctor;

/* UI helpers */
const Section = ({ title, children }) => (
  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
    <h2 className="text-sm text-slate-400">{title}</h2>
    {children}
  </div>
);

const Grid = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{children}</div>
);

const Input = ({ name, placeholder, type = "text", onChange }) => (
  <input
    name={name}
    onChange={onChange}
    type={type}
    placeholder={placeholder}
    className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none text-white"
  />
);