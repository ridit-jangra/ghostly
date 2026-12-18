import { BotAvatar, Button, ghostAvatar } from "@ghostly/ui";
import { cn } from "@ghostly/ui/lib/cn";

export function NotConnected({ className }: { className?: string }) {
  return (
    <div className={cn("bg-foreground p-3.5 flex items-center justify-between h-full", className)}>
      <div className="pl-20">
        <BotAvatar
          definition={ghostAvatar}
          size={650}
          color="var(--ghost)"
          state="working"
          followPointer
          />
      </div>
      <div className="pr-20">
        <p className="text-accent text-[4rem] font-jetbrains-mono text-center pb-5">Not connected :(</p>
        <div className="w-min h-min rounded-full bg-black/35 p-3 transition-all">
          <Button className="font-jetbrains-mono bg-accent hover:bg-accent/90 w-min text-[8rem] rounded-full cursor-pointer px-18 h-full">Connect!</Button>
        </div>
      </div>
    </div>
  );
}
