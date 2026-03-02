import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";

// Creamos la app React
ReactDOM.createRoot(document.getElementById("root")).render(
  // RouterProvider permite usar rutas
  <RouterProvider router={router} />
);