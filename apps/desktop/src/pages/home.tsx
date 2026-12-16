import { GhostIcon } from "../components/custom-icons";
import { Empty } from "../components/empty";

export function Home() {
  return (
    <div className="h-full min-h-0 flex flex-col">
      <header className="relative flex-none mb-10 text-[clamp(40px,8vw,100px)]/[1] font-mono tracking-[-0.07em] select-none ml-2 [&>svg]:ml-2 [&>svg]:w-8 [&>svg]:inline-block [&>svg]:align-top">
        Ghostly
        <GhostIcon />
      </header>

      <Empty className="flex-1 min-h-0 rounded-2xl" />
    </div>
  );
}
