import { SidebarOpen } from "lucide-react";

export default function MainHeader({
  onHamburgerClick,
}: {
  onHamburgerClick: React.MouseEventHandler<SVGSVGElement>;
}) {
  return (
    <header className="fixed w-full border-b bg-slate-900 border-white/20 top-0 z-40 flex py-5 px-3 gap-6 backdrop-blur-3xl">
      <div className="md:hidden">
        <SidebarOpen onClick={onHamburgerClick} />
      </div>
      <p>lorem lorem lorem lorem</p>
    </header>
  );
}
