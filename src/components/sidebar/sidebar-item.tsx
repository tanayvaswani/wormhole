"use client";

import { Dispatch, SetStateAction } from "react";
import { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface SidebarItemProps {
  icon: LucideIcon;
  href: string;
  label: string;
  active: string;
  setActive: Dispatch<SetStateAction<string>>;
}

const SidebarItem = ({
  icon: Icon,
  label,
  active,
  setActive,
}: SidebarItemProps) => {
  return (
    <Button
      onClick={() => setActive(label)}
      variant={"ghost"}
      className={cn(
        "flex items-center justify-start gap-x-2 px-2 border-2 border-transparent",
        active == label &&
          "bg-zinc-300/40 hover:bg-zinc-300/50 border-2 border-zinc-300/20"
      )}
    >
      <div className="flex items-center justify-start gap-x-2">
        <Icon
          className={cn("text-zinc-800", active == label && "text-zinc-800")}
        />

        {label}
      </div>
    </Button>
  );
};

export default SidebarItem;
