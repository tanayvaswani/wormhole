"use client";

import { useState } from "react";
import {
  Bookmark,
  FlaskConical,
  FolderKanban,
  Home,
  LogOut,
  Phone,
} from "lucide-react";

import SidebarItem from "./sidebar-item";

export const routes = [
  {
    icon: Home,
    label: "Home",
    href: "/home",
  },
  {
    icon: FolderKanban,
    label: "Registry",
    href: "/registry",
  },
  {
    icon: FlaskConical,
    label: "Playground",
    href: "/playground",
  },
  {
    icon: Bookmark,
    label: "Bookmarks",
    href: "/bookmarks",
  },
];

export const bottomRoutes = [
  {
    icon: Phone,
    label: "Support",
    href: "#",
  },
  {
    icon: LogOut,
    label: "Logout",
    href: "#",
  },
];

const SidebarRoutes = () => {
  const [active, setActive] = useState<string>("Home");

  return (
    <div className="flex flex-col justify-between h-full w-full px-3">
      <div className="flex flex-col gap-1">
        {routes.map((route, index) => (
          <SidebarItem
            key={index}
            active={active}
            setActive={setActive}
            label={route.label}
            icon={route.icon}
            href={route.href}
          />
        ))}
      </div>

      <div className="flex flex-col gap-1">
        {bottomRoutes.map((route, index) => (
          <SidebarItem
            key={index}
            active={active}
            setActive={setActive}
            label={route.label}
            icon={route.icon}
            href={route.href}
          />
        ))}
      </div>
    </div>
  );
};

export default SidebarRoutes;
