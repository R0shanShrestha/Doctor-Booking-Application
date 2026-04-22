import React, { createContext, useState } from "react";

export const AppContextProvider = createContext({
  tab: "",
  settab: () => {},
  state: "",
  setstate: () => {},
  slotDateFormat: () => {},
});
const AppContext = ({ children }) => {
  const [tab, settab] = useState("dashboard");
  const [state, setstate] = useState("Admin");

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const slotDateFormat = (date) => {
    try {
      if (!date) return "N/A";
      const parts = String(date).split("-");
      if (parts.length !== 3) return date;
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    } catch (err) {
      return "N/A";
    }
  };
  return (
    <AppContextProvider.Provider
      value={{ tab, settab, state, setstate, slotDateFormat }}
    >
      {children}
    </AppContextProvider.Provider>
  );
};

export default AppContext;
