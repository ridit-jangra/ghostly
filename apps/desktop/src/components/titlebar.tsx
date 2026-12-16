
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Minus, Square, X } from "lucide-react";

const appWindow = getCurrentWindow();

export function Titlebar() {
  return (
    <header className="flex items-center select-none gap-1 pt-1 px-2">
      <div
        data-tauri-drag-region
        className="h-8 flex items-center px-4 bg-accent rounded-full"
      >
        <span className="font-inter font-medium">Ghostly</span>
      </div>

      <div
        data-tauri-drag-region
        className="flex-1 h-8 flex items-center px-4 bg-accent rounded-full"
      >

      </div>

      <div className="flex h-8 bg-accent rounded-full overflow-hidden">
        <button
          onClick={() => appWindow.minimize()}
          className="w-11 flex items-center justify-center hover:bg-foreground hover:text-accent transition-all outline-none"
        >
          <Minus size={15} />
        </button>

        <button
          onClick={() => appWindow.toggleMaximize()}
          className="w-11 flex items-center justify-center hover:bg-foreground hover:text-accent transition-all outline-none"
        >
          <Square size={13} />
        </button>

        <button
          onClick={() => appWindow.close()}
          className="w-11 flex items-center justify-center hover:bg-foreground hover:text-accent transition-all outline-none"
        >
          <X size={15} />
        </button>
      </div>
    </header>
  );
}
