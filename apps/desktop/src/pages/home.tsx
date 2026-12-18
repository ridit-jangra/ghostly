import { BotAvatar, catAvatar } from "@ghostly/ui";
import { NotConnected } from "../components/not-connected";
import { useState, useEffect } from "react";

const STATES = ["idle", "thinking", "working", "done"] as const;
type AvatarState = (typeof STATES)[number];

export function Home() {
  const [state, setState] = useState<AvatarState>("idle");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % STATES.length;
      setState(STATES[i]);
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const ghost = getComputedStyle(document.documentElement).getPropertyValue("--ghost").trim();

  return (
    <div className="h-full min-h-0 flex flex-col">
      <header className="relative flex flex-none mb-10 text-[clamp(40px,8vw,100px)]/[1] font-mono tracking-[-0.07em] select-none ml-2 [&>svg]:ml-2 [&>svg]:w-8 [&>svg]:inline-block [&>svg]:align-top">
        Ghostly
        <span className="pl-2">
          <BotAvatar
            definition={catAvatar}
            size={50}
            color={ghost}
            state={state}
            reducedMotion={false}
            followPointer
          />
        </span>
      </header>

      <NotConnected className="flex-1 min-h-0 rounded-2xl" />
    </div>
  );
}
