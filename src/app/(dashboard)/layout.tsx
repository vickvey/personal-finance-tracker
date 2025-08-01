"use client";
import LeftSidebar from "@/components/dashboard/left-sidebar";
import MainHeader from "@/components/dashboard/main-header";
import RightSidebar from "@/components/dashboard/right-sidebar";
import { useSidebar } from "@/hooks/useSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isOpen, open, close } = useSidebar();

  return (
    <div className="flex min-h-screen w-full relative font-poppins">
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={close}
        />
      )}
      <LeftSidebar isOpen={isOpen} onClose={close} />
      <main aria-label="Main Content" className="w-full overflow-auto">
        <MainHeader onHamburgerClick={open} />
        <div aria-label="Main Dashboard Content">{children}</div>
      </main>
      <RightSidebar />
    </div>
  );
}
