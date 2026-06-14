"use client";

import Link from "next/link";
import { Bell, Question } from "@phosphor-icons/react";

interface AppHeaderProps {
  mapLoaded?: boolean;
}

export function AppHeader({ mapLoaded = false }: AppHeaderProps) {
  return (
    <header className="flex w-full border-b border-[#F5F5F5] bg-[#FBFBFB]">
      <div className="flex shrink-0 items-center bg-[#FBFBFB] px-8 py-3">
        <Link
          href="/"
          className="whitespace-nowrap text-2xl font-semibold tracking-[-0.48px] text-[#1A1A1A] no-underline"
        >
          FarmAI
        </Link>
      </div>

      <div className="flex flex-1 items-center justify-between bg-[#FBFBFB] px-8 py-3">
        <nav className="flex items-center gap-3 text-[17px] leading-[1.4]">
          <Link
            href="/farmland/new"
            className="font-normal text-[#727272] no-underline transition-colors hover:text-[#1A1A1A]"
          >
            All farmlands
          </Link>
          <span className="font-normal text-[#C8C8C8]">/</span>
          <span className="font-medium text-[#1A1A1A]">Add a farmland</span>
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="text-[#1A1A1A] transition-opacity hover:opacity-70"
          >
            <Bell size={24} weight="fill" color="#1A1A1A" />
          </button>
          <button
            type="button"
            aria-label="Help"
            className="text-[#1A1A1A] transition-opacity hover:opacity-70"
          >
            <Question size={24} weight="fill" color="#1A1A1A" />
          </button>
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-[15px] font-medium tracking-[-0.3px] ${
              mapLoaded
                ? "bg-[#038B36] text-[#D0F4B5]"
                : "bg-[#233615] text-[#D0F4B5]"
            }`}
            aria-label="User avatar"
          >
            AF
          </div>
        </div>
      </div>
    </header>
  );
}
