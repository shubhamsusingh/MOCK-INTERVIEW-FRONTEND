import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[rgb(var(--bg))]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 xs:px-5 sm:py-10 md:px-8">
        <Outlet />
      </main>
    </div>
  );
}
