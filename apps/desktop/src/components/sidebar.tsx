
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@ghostly/ui"
import {
  FilesIcon,
  HomeIcon,
  SettingsIcon,
  SmartphoneIcon,
  type LucideIcon,
} from "lucide-react"
import { Page } from "../types"
import { cn } from "@ghostly/ui/lib/cn"

type SidebarItem = {
  name: string
  icon: LucideIcon
  page: Page
}

const sidebarItems: {
  top: SidebarItem[]
  bottom: SidebarItem[]
} = {
  top: [
    { name: "Home", icon: HomeIcon, page: "home" },
    { name: "Files", icon: FilesIcon, page: "files" },
    { name: "Mirroring", icon: SmartphoneIcon, page: "mirroring" },
  ],
  bottom: [
    { name: "Settings", icon: SettingsIcon, page: "settings" },
  ],
}

function SidebarItemButton({ item, setPage, activePage }: {item: SidebarItem, setPage: (page: Page) => void, activePage: Page}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
      <Button
        variant="icon"
        size="icon-xs"
        className={cn("cursor-pointer", activePage === item.page && "bg-accent p-2")}
        aria-label={item.name}
        onClick={() => {
          setPage(item.page)
        }}
      >
        <item.icon />
          </Button>
      </TooltipTrigger>
      <TooltipContent side="right" className="text-[16px] font-sans tracking-wide">
        {item.name}
      </TooltipContent>
    </Tooltip>
  )
}

export function Sidebar({setPage, page}: {setPage: (page: Page) => void, page: Page}) {
  return (
    <aside className="flex h-full w-12 flex-none flex-col items-center justify-between py-5">
      <div className="flex flex-col gap-7 items-center">
        {sidebarItems.top.map((item) => (
          <SidebarItemButton key={item.name} item={item} setPage={setPage} activePage={page} />
        ))}
      </div>

      <div className="flex flex-col items-center gap-7">
        {sidebarItems.bottom.map((item) => (
          <SidebarItemButton key={item.name} item={item} setPage={setPage} activePage={page} />
        ))}
      </div>
    </aside>
  )
}
