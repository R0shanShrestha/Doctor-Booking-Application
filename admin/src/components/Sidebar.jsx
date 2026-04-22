import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";

export const Sidebar = ({ links, tab, settab, state, logout, closeMobile }) => {
  return (
    <div className="flex flex-col h-full w-64 bg-[#0b1220] text-white border-r border-white/10">

      {/* LOGO */}
      <div className="flex flex-col items-center py-6 border-b border-white/10">

        <Link
          to={state === "Admin" ? "/admin/dashboard/" : "/doctor/dashboard/"}
          className="text-2xl font-bold text-emerald-400"
        >
          MediBook
        </Link>

        <span className="mt-2 text-xs px-3 py-1 rounded-full bg-white/10 text-slate-300 border border-white/10">
          {state}
        </span>

      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 flex flex-col mt-4 px-2 gap-1 overflow-y-auto">

        {links.map(({ key, label, icon, to }) => (
          <Link
            key={key}
            to={to}
            onClick={() => {
              settab(key);
              if (closeMobile) closeMobile(false);
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
              ${
                tab === key
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-md"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
          >
            <span className="text-lg">{icon}</span>
            <span>{label}</span>
          </Link>
        ))}

      </nav>

      {/* LOGOUT */}
      <div className="p-4 border-t border-white/10">

        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Logout</span>
        </button>

      </div>

    </div>
  );
};