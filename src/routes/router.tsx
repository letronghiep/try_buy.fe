import { Suspense } from "react";
import { generateAutoRoutes } from "./autoRoutes";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/login";
import AuthLayout from "../layouts/AuthLayout";

const autoRoutes = generateAutoRoutes();

const withSuspense = (el: React.ReactNode) => {
  return <Suspense fallback={<div>Loading...</div>}>{el}</Suspense>;
};

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: autoRoutes.map((r) => ({
      ...r,
      element: withSuspense(r.element),
    })),
  },
   {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);
