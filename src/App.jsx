import DashboardLayoutBasic from "./components/Layout";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <DashboardLayoutBasic />,
      children: [
        {
          path: "/",
          element: <Dashboard />,
        },
        {
          path: "aboutus",
          element: <About />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
