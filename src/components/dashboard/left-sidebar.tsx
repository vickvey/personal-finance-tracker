"use client";
import Link from "next/link";
import { useLeftSidebarBehavior } from "@/hooks/useLeftSidebarBehavior";
import {
  CalendarSearchIcon,
  Coins,
  LayoutDashboard,
  LucideBarChart3,
  LucideChartNoAxesCombined,
  LucideHandHeart,
  LucideHelpCircle,
  LucideLogOut,
  LucideSettings,
  Wallet,
} from "lucide-react";

// Menu sections data
const menuSections = [
  {
    title: "General",
    items: [
      {
        name: "Dashboard",
        icon: <LayoutDashboard />,
      },
      {
        name: "All Expenses",
        icon: <Wallet />,
      },
      {
        name: "Bill & Subscription",
        icon: <CalendarSearchIcon />,
      },
      {
        name: "Investment",
        icon: <Coins />,
      },
    ],
  },
  {
    title: "Tools",
    items: [
      {
        name: "Insight",
        icon: <LucideBarChart3 />,
      },
      {
        name: "Analytics",
        icon: <LucideChartNoAxesCombined />,
      },
    ],
  },
  {
    title: "Other",
    items: [
      {
        name: "Settings",
        icon: <LucideSettings />,
      },
      {
        name: "Help Center",
        icon: <LucideHelpCircle />,
      },
      {
        name: "Support",
        icon: <LucideHandHeart />,
      },
      {
        name: "Log Out",
        icon: <LucideLogOut />,
      },
    ],
  },
];

// Sidebar Header Component
function SidebarHeader() {
  return (
    <section id="sidebar-header" className="flex flex-col">
      <h2 className="flex items-center gap-2">
        <span className="h-8 w-8 bg-white/40 rounded-full"></span>
        <span className="text-xl font-serif font-bold">EXPENSIFY</span>
      </h2>
    </section>
  );
}

// Sidebar Menu Section Component
function SidebarMenuSection({
  section,
}: {
  section: { title: string; items: { name: string; icon: any }[] };
}) {
  return (
    <section key={section.title} className="space-y-2 mt-3">
      <h3 className="text-white/50 uppercase text-xs font-semibold">
        {section.title}
      </h3>
      <nav className="px-2">
        <ul className="flex flex-col gap-1 text-sm text-white/80">
          {section.items.map((item, idx) => (
            <li key={idx}>
              <Link
                href="#"
                className="flex gap-2 py-2 px-3 rounded-lg hover:bg-gray-800 transition-colors items-center"
              >
                <span className="text-white/80">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <hr className="opacity-50 text-white/50" />
    </section>
  );
}

// Sidebar Footer Component
function SidebarFooter() {
  return (
    <section id="sidebar-footer">
      <div className="mt-8 bg-zinc-950 hover:scale-105 py-3 text-white/50 px-2.5 border border-white/20 rounded-lg hover:shadow-lg">
        <p>Upgrade to Premium</p>
        <p>Get 50% Off - Offer Valid till 6 Hours</p>
      </div>
    </section>
  );
}

// Main LeftSidebar Component
export default function LeftSidebar({
  isOpen = false,
  onClose,
}: {
  isOpen: boolean;
  onClose?: () => void;
}) {
  useLeftSidebarBehavior(isOpen, onClose);

  return (
    <aside
      role="navigation"
      aria-label="Left Sidebar"
      aria-expanded={isOpen}
      className={`z-50 bg-gray-950 backdrop-blur-3xl shadow-lg md:shadow-xl border-r overflow-auto scrollbar-thin scrollbar-thumb-blue-900 scrollbar-track-gray-800 hover:scrollbar-thumb-blue-950 border-white/20 py-4 px-3 h-screen w-64 lg:w-80 
        transition-transform transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0
        fixed top-0 left-0 md:sticky md:top-0 
        ${isOpen ? "block" : "hidden"} md:block`}
    >
      <SidebarHeader />

      <div id="sidebar-main" className="mt-14">
        {menuSections.map((section) => (
          <SidebarMenuSection key={section.title} section={section} />
        ))}
      </div>

      <SidebarFooter />
    </aside>
  );
}
