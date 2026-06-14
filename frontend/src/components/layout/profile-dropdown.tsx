"use client";

import Link from "next/link";

interface Props {

  open: boolean;

  onLogout: () => void;

}

export default function ProfileDropdown({

  open,

  onLogout,

}: Props) {

  if (!open)
    return null;

  return (

    <div
      className="
      absolute
      right-0
      top-14
      w-56
      bg-white
      dark:bg-slate-800
      rounded-2xl
      border
      border-slate-200
      dark:border-slate-700
      shadow-xl
      overflow-hidden
      z-50
      "
    >

      <Link
        href="/settings"
        className="
        block
        p-4
        text-slate-700
        dark:text-slate-200
        hover:bg-slate-50
        dark:hover:bg-slate-700
        transition
        "
      >
        Settings
      </Link>

      <button

        onClick={
          onLogout
        }

        className="
        w-full
        text-left
        p-4
        text-red-600
        dark:text-red-400
        hover:bg-red-50
        dark:hover:bg-red-900/20
        transition
        "

      >
        Logout
      </button>

    </div>

  );

}