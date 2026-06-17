import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />
      <main className="pt-16 p-4 container mx-auto">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
