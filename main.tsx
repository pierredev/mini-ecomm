import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import { RouterProvider } from "react-router/dom";
import { AppLayout } from "./app/components/AppLayout";
import Welcome from "./app/components/Welcome";
import "./app/app.css";
import NotFound from "~/components/NotFound";
import Error from "~/components/Error";
import Cart from "~/components/Cart";

const Products = React.lazy(() => import("./app/components/Products/Products"));
const ProductDetail = React.lazy(() => import("./app/components/Products/ProductDetail"));

const router = createBrowserRouter(createRoutesFromElements(
  <Route path="/" element={<AppLayout />}>
    <Route index element={<Welcome />} />
    <Route path="products" 
      element={<Products />} 
      errorElement={<Error />}
      loader={async () => {
          const { loader } = await import("~/components/Products/Products");
          return loader();
        }} />
    <Route path="products/:productId"
      element={<ProductDetail />}
      errorElement={<Error />}
      loader={async ({ params }) => {
          const { loader } = await import("~/components/Products/ProductDetail");
          return loader({ params });
        }} />
    <Route path="cart" element={<Cart />} />
    <Route path="*" element={<NotFound />} />
  </Route>
));

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <React.Suspense fallback={<div className="text-center">Chargement de la page...</div>}>
      <RouterProvider router={router} />
    </React.Suspense>
  </React.StrictMode>
);
