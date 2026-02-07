import React from "react";
import MyCabinetHeader from "./components/MyCabinetHeader";

export default function ChaptersLayout({ children }) {
  return (
    <>
      <MyCabinetHeader />
      {children}
    </>
  );
}
