import { Cog, MoveRight } from "lucide-react";

import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <div className="flex flex-col gap-3 items-start w-full">
      <h1 className="text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-t from-zinc-600 to-zinc-900 pb-3">
        Prompt Brain for Every Team!
      </h1>
      <p className="text-zinc-600 text-base md:text-lg">
        Say no to Google Sheets, Notion Documents, etc. to manage your prompts.
        WormholeAI is a simple, easy-to-use, and powerful tool to manage your
        prompts.
      </p>

      <div className="flex gap-3 mt-6">
        <Button variant={"cta"} size={"cta"}>
          Request Demo <Cog className="h-4 w-4" />
        </Button>
        <Button variant="outline" className="h-10">
          Learn More <MoveRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;
