import { GhostIcon } from "../components/custom-icons";

export function Home() {
  return (
    <div>
      <header className="relative flex-none mb-10 text-[clamp(40px,8vw,100px)]/[1] font-mono tracking-[-0.07em] select-none mt-2 ml-2 [&>svg]:ml-2 [&>svg]:w-8 [&>svg]:inline-block [&>svg]:align-top">
        Ghostly
        <GhostIcon />
      </header>
    </div>
  )
}
