"use client";

import {
  useQueryClient,
} from "@tanstack/react-query";

import {
  markNotificationRead,
  markAllNotificationsRead,
} from "@/services/notifications";

interface NotificationDropdownProps {

  notifications: any[];

  open: boolean;

}

export default function NotificationDropdown({

  notifications,

  open,

}: NotificationDropdownProps) {

  const queryClient =
    useQueryClient();

  if (!open)
    return null;

  const handleRead =
    async (
      id: number
    ) => {

      await markNotificationRead(
        id
      );

      await queryClient.invalidateQueries({
        queryKey: [
          "notifications"
        ]
      });

      await queryClient.refetchQueries({
        queryKey: [
          "notifications"
        ]
      });

    };

  const handleReadAll =
    async () => {

      await markAllNotificationsRead();

      await queryClient.invalidateQueries({
        queryKey: [
          "notifications"
        ]
      });

      await queryClient.refetchQueries({
        queryKey: [
          "notifications"
        ]
      });

    };

  return (

    <div
      className="
      absolute
      right-0
      top-14
      w-96
      bg-white
      dark:bg-slate-800
      rounded-2xl
      border
      border-slate-200
      dark:border-slate-700
      shadow-xl
      z-50
      "
    >

      {/* Header */}

      <div
        className="
        p-4
        border-b
        border-slate-200
        dark:border-slate-700
        flex
        items-center
        justify-between
        "
      >

        <h2
          className="
          font-bold
          text-lg
          text-slate-900
          dark:text-white
          "
        >
          Notifications
        </h2>

        {

          notifications.some(
            (item: any) => !item.is_read
          ) && (

            <button
              onClick={async (e) => {
                e.stopPropagation();
                await handleReadAll();
              }}

              className="
              text-sm
              text-blue-600
              hover:underline
              "

            >
              Mark All Read
            </button>

          )

        }

      </div>

      {/* Body */}

      <div
        className="
        max-h-96
        overflow-y-auto
        "
      >

        {

          notifications.length === 0

          ? (

            <div
              className="
              p-6
              text-center
              text-slate-500
              dark:text-slate-400
              "
            >
              No notifications available.
            </div>

          )

          : (

            notifications.map(
              (
                item: any
              ) => (

                <div

                  key={
                    item.id
                  }

                  onClick={() =>
                    handleRead(
                      item.id
                    )
                  }

                  className={`
                    p-4
                    border-b
                    border-slate-200
                    dark:border-slate-700
                    cursor-pointer
                    transition-colors
                    duration-200

                    ${
                      item.is_read
                        ? "bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700"
                        : "bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/30 dark:hover:bg-blue-900/50"
                    }
                  `}

                >

                  <p
                    className="
                    font-medium
                    text-slate-900
                    dark:text-white
                    "
                  >
                    {item.message}
                  </p>

                  <p
                    className="
                    text-xs
                    text-slate-500
                    dark:text-slate-400
                    mt-1
                    "
                  >
                    {
                      new Date(
                        item.created_at
                      ).toLocaleString()
                    }
                  </p>

                </div>

              )
            )

          )

        }

      </div>

    </div>

  );

}