"use client";

import {
  Bell,
  User,
} from "lucide-react";

import {
  useRouter,
} from "next/navigation";

import {
  useState,
} from "react";

import {
  useAuthStore,
} from "@/store/auth-store";

import {
  useNotifications,
} from "@/hooks/use-notifications";

import NotificationDropdown from "@/components/layout/notification-dropdown";
import ProfileDropdown from "@/components/layout/profile-dropdown";
import ThemeToggle from "@/components/layout/theme-toggle";

export default function Topbar() {

  const router =
    useRouter();

  const [
    showNotifications,
    setShowNotifications,
  ] = useState(
    false
  );

  const [
    showProfile,
    setShowProfile,
  ] = useState(
    false
  );

  const notifications =
    useNotifications();

  const logout =
    useAuthStore(
      (state) =>
        state.logout
    );

  const handleLogout =
    () => {

      logout();

      router.push(
        "/login"
      );

    };

  return (

    <header

      className="
      h-16
      bg-white/95
      dark:bg-slate-900/95
      backdrop-blur-md
      border-b
      border-slate-200
      dark:border-slate-800
      flex
      items-center
      justify-between
      px-8
      transition-all
      duration-300
      shadow-sm
      "

    >

      {/* Left Side */}

      <div

        className="
        flex
        items-center
        gap-4
        "

      >

        <div>

          <h2

            className="
            text-2xl
            font-extrabold
            tracking-tight
            text-slate-900
            dark:text-white
            "

          >
            PulseAI Platform
          </h2>

          <p

            className="
            text-sm
            text-slate-500
            dark:text-slate-400
            "

          >
            Enterprise AI Market Intelligence
          </p>

        </div>

      </div>

      {/* Right Side */}

      <div

        className="
        flex
        items-center
        gap-4
        "

      >

        {/* Theme Toggle */}

        <ThemeToggle />

        {/* Notification Bell */}

        <div
          className="
          relative
          "
        >

          <button

            onClick={
              () =>
                setShowNotifications(
                  !showNotifications
                )
            }

            className="
            relative
            p-2
            rounded-xl
            text-slate-700
            dark:text-slate-300
            hover:bg-slate-100
            dark:hover:bg-slate-800
            hover:text-blue-600
            dark:hover:text-blue-400
            transition-all
            duration-200
            "

          >

            <Bell
              size={22}
            />

            {
              notifications.data
                ?.filter(
                  (
                    item: any
                  ) =>
                    !item.is_read
                )
                .length > 0 && (

                  <span

                    className="
                    absolute
                    -top-1
                    -right-1
                    min-w-[18px]
                    h-[18px]
                    rounded-full
                    bg-red-500
                    text-white
                    text-[10px]
                    flex
                    items-center
                    justify-center
                    px-1
                    border-2
                    border-white
                    dark:border-slate-900
                    "

                  >

                    {

                      notifications.data
                        ?.filter(
                          (
                            item: any
                          ) =>
                            !item.is_read
                        )
                        .length

                    }

                  </span>

                )
            }

          </button>

          <NotificationDropdown

            notifications={
              notifications.data ??
              []
            }

            open={
              showNotifications
            }

          />

        </div>

        {/* Profile Section */}

        <div
          className="
          relative
          "
        >

          <button

            onClick={
              () =>
                setShowProfile(
                  !showProfile
                )
            }

            className="
            flex
            items-center
            gap-3
            px-2
            py-1
            rounded-xl
            hover:bg-slate-100
            dark:hover:bg-slate-800
            transition-all
            duration-200
            "

          >

            <div

              className="
              w-10
              h-10
              rounded-full
              bg-blue-600
              text-white
              flex
              items-center
              justify-center
              shadow-sm
              "

            >

              <User
                size={18}
              />

            </div>

            <div

              className="
              hidden
              xl:block
              text-left
              "

            >

              <p

                className="
                text-sm
                font-semibold
                text-slate-900
                dark:text-white
                "

              >
                Logged User
              </p>

              <p

                className="
                text-xs
                text-slate-500
                dark:text-slate-400
                "

              >
                PulseAI Account
              </p>

            </div>

          </button>

          <ProfileDropdown

            open={
              showProfile
            }

            onLogout={
              handleLogout
            }

          />

        </div>

      </div>

    </header>

  );

}