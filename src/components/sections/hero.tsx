import { MoveRight } from "lucide-react";

import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <div className="flex flex-col gap-3 items-start w-full">
      <h1 className="text-3xl md:text-5xl font-semibold text-zinc-800 text-transparent bg-clip-text bg-gradient-to-tr from-zinc-700 to-zinc-900">
        Prompt Brain for Every Team!
      </h1>
      <p className="text-zinc-600 text-base md:text-lg">
        Say no to Google Sheets, Notion Documents, etc. to manage your prompts.
        Prompt Brain is a simple, easy-to-use, and powerful tool to manage your
        prompts.
      </p>

      <div className="flex gap-3 mt-6">
        <Button>
          Get Started <MoveRight className="h-4 w-4 ml-1" />
        </Button>
        <Button variant="outline">Learn More</Button>
      </div>
    </div>
  );
};

export default HeroSection;
