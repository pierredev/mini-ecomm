import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import { RouterProvider } from "react-router/dom";
import { AppLayout } from "./app/components/AppLayout";
import Welcome from "./app/components/Welcome";
import "./app/app.css";
import NotFound from "~/components/NotFound";
import Products, { loader as productsLoader } from "~/components/Products/Products";
import Error from "~/components/Error";
import Cart from "~/components/Cart";

const router = createBrowserRouter(createRoutesFromElements(
  <Route path="/" element={<AppLayout />}>
    <Route index element={<Welcome />} />
    <Route path="products" 
      element={<Products />} 
      errorElement={<Error />}
      loader={productsLoader} />
    <Route path="cart" element={<Cart />} />
    <Route path="*" element={<NotFound />} />
  </Route>
));

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
