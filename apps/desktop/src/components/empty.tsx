import { Button } from "@ghostly/ui";
import { cn } from "@ghostly/ui/lib/cn";

export function Empty({ className }: { className?: string }) {
  return (
    <div className={cn("bg-foreground p-3.5 flex flex-col items-center justify-center h-full", className)}>
      <div className="absolute top-[35%] left-[35%]">
        <p className="text-accent text-[4rem]">Not connected</p>
        <Button className="font-jetbrains-mono bg-accent hover:bg-accent/80 w-full text-xl h-13 rounded-lg cursor-pointer">Connect now!</Button>
      </div>
      <img src="/not-connected.svg" alt="not-connected" className="w-300" />
    </div>
  );
}
