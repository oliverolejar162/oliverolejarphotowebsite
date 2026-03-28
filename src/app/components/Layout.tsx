import { Suspense } from "react";
import { Outlet } from "react-router";
import { Navbar } from "./Navbar";

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <div className="w-5 h-5 border border-[#C9A96E]/40 rotate-45 animate-pulse" />
    </div>
  );
}

export function Layout() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </>
  );
}
