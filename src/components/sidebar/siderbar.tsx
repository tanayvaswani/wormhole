import Link from "next/link";

import SidebarRoutes from "./sidebar-routes";

const Sidebar = () => {
  return (
    <div className="h-full border-r border-[#E9EAEB] bg-[#FFFFFF] flex flex-col overflow-y-auto py-6">
      <Link href={"/home"} className="px-3 pb-6">
        <span className="text-lg md:text-xl font-semibold text-zinc-800">
          <span className="text-emerald-700">❋</span> WormholeAI
        </span>
      </Link>

      <div className="flex flex-col gap-4 w-full h-full">
        <SidebarRoutes />
      </div>
    </div>
  );
};

export default Sidebar;
