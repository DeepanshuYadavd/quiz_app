import React from "react";
import { Outlet } from "react-router-dom";

const Test = () => {
  return (
    <>
      <h1> this is test layout</h1>
      <Outlet />
    </>
  );
};

export default Test;
