"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Header() {
  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-xl px-6 flex items-center justify-between z-50">
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <label htmlFor="dashboard-search" className="sr-only">
            Search dashboard
          </label>
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            id="dashboard-search"
            type="search"
            aria-label="Search dashboard"
            placeholder="Search anything..."
            className="pr-10 bg-muted/50 border-none focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="View notifications"
        >
          <Bell size={20} aria-hidden="true" />
          <span className="absolute -top-1 -right-1 h-4 min-w-[1rem] rounded-full bg-red-500 px-1.5 text-[10px] font-semibold text-white flex items-center justify-center">
            3
          </span>
        </Button>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">Muhammed Kenno</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>

          <button
            type="button"
            aria-label="Open profile menu"
            className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="Muhammed Kenno" />
              <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                MK
              </AvatarFallback>
            </Avatar>
          </button>
        </div>
      </div>
    </header>
  );
}