import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import HomePage from "../pages/home/HomePage";
import InsurancePage from "../pages/insurance/InsurancePage";
import OrdersPage from "../pages/orders/OrdersPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "insurance",
        element: <InsurancePage />,
      },
      {
        path: "orders",
        element: <OrdersPage />,
      },
    ],
  },
]);
