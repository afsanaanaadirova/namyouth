import React from "react";
import { Outlet } from "react-router-dom";
import CabinetLayout from "../../components/layout/public/CabinetLayout";
import MyCabinetView from "./MyCabinetView";
import { useLocation } from "react-router-dom";
import { ScrollRestoration } from "react-router-dom";

const MyCabinetLayout = () => {
  const location = useLocation();
  return (
    <>
      <CabinetLayout>
        {/* <ScrollRestoration/> */}
        <Outlet />
        {location.pathname === "/myCabinet" ? <MyCabinetView /> : null}
      </CabinetLayout>
    </>
  );
};

export default MyCabinetLayout;
