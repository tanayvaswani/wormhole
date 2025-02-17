import { MoveRight } from "lucide-react";
import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <div className="fixed top-0 w-full h-16 bg-gradient-to-b from-zinc-50/10 to-transparent backdrop-blur-sm flex items-center justify-between md:px-0 px-6">
      <div className="flex items-center w-full justify-between md:max-w-screen-lg md:mx-auto">
        <span className="text-lg md:text-2xl font-semibold text-zinc-800">
          <span className="text-emerald-700">❋</span> WormholeAI
        </span>

        <div className="flex gap-3">
          <Button variant="outline" size={"sm"}>
            Platform
          </Button>
          <Button size={"sm"} variant={"cta"}>
            Get Started
            <MoveRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
