"use client";

import { useEffect, useState } from "react";

import {
  getSettings,
  saveSettings
} from "@/services/settings";

import ThemeToggle from "@/components/layout/theme-toggle";

import toast from "react-hot-toast";

export default function SettingsPage() {

  const [

    form,

    setForm

  ] = useState({

    default_symbol:
      "NVDA",

    ai_model:
      "llama3-8b-8192",

    dashboard_refresh:
      30,

    notifications_enabled:
      true

  });

  useEffect(() => {

    load();

  }, []);

  async function load() {

    const data =
      await getSettings();

    if (
      data
    ) {

      setForm(
        data
      );

    }

  }

  async function save() {

    await saveSettings(
      form
    );

    toast.success(
      "Settings Saved!"
    );

  }

  return (

    <div
      className="
      max-w-4xl
      mx-auto
      p-8
      space-y-8
      "
    >

      <h1
        className="
        text-4xl
        font-bold
        text-slate-900
        dark:text-white
        "
      >
        Settings
      </h1>

      {/* Theme Card */}

      <div
        className="
        bg-white
        dark:bg-slate-800
        border
        border-slate-200
        dark:border-slate-700
        rounded-2xl
        p-6
        shadow-sm
        transition-colors
        "
      >

        <h2
          className="
          text-xl
          font-semibold
          mb-4
          text-slate-900
          dark:text-white
          "
        >
          Appearance
        </h2>

        <div
          className="
          flex
          items-center
          justify-between
          "
        >

          <div>

            <p
              className="
              font-medium
              text-slate-900
              dark:text-white
              "
            >
              Theme
            </p>

            <p
              className="
              text-sm
              text-slate-500
              dark:text-slate-400
              "
            >
              Toggle between light and dark mode.
            </p>

          </div>

          <ThemeToggle />

        </div>

      </div>

      {/* Settings Form */}

      <div
        className="
        bg-white
        dark:bg-slate-800
        border
        border-slate-200
        dark:border-slate-700
        rounded-2xl
        p-6
        space-y-6
        shadow-sm
        transition-colors
        "
      >

        <div>

          <label
            className="
            block
            mb-2
            font-medium
            text-slate-700
            dark:text-slate-300
            "
          >
            Default Symbol
          </label>

          <input

            className="
            w-full
            border
            border-slate-300
            dark:border-slate-600
            rounded-lg
            p-3
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            "

            value={
              form.default_symbol
            }

            onChange={(e) =>
              setForm({

                ...form,

                default_symbol:
                e.target.value

              })
            }

          />

        </div>

        <div>

          <label
            className="
            block
            mb-2
            font-medium
            text-slate-700
            dark:text-slate-300
            "
          >
            AI Model
          </label>

          <select

            className="
            w-full
            border
            border-slate-300
            dark:border-slate-600
            rounded-lg
            p-3
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            "

            value={
              form.ai_model
            }

            onChange={(e) =>
              setForm({

                ...form,

                ai_model:
                e.target.value

              })
            }

          >

            <option>
              llama3-8b-8192
            </option>

            <option>
              llama3-70b-8192
            </option>

          </select>

        </div>

        <div>

          <label
            className="
            block
            mb-2
            font-medium
            text-slate-700
            dark:text-slate-300
            "
          >
            Dashboard Refresh (seconds)
          </label>

          <input

            type="number"

            className="
            w-full
            border
            border-slate-300
            dark:border-slate-600
            rounded-lg
            p-3
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            "

            value={
              form.dashboard_refresh
            }

            onChange={(e) =>
              setForm({

                ...form,

                dashboard_refresh:
                Number(
                  e.target.value
                )

              })
            }

          />

        </div>

        <div
          className="
          flex
          items-center
          gap-3
          "
        >

          <input

            type="checkbox"

            checked={
              form.notifications_enabled
            }

            onChange={(e) =>
              setForm({

                ...form,

                notifications_enabled:
                e.target.checked

              })
            }

          />

          <label
            className="
            text-slate-700
            dark:text-slate-300
            "
          >
            Enable Notifications
          </label>

        </div>

        <button

          onClick={
            save
          }

          className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-6
          py-3
          rounded-lg
          transition
          "

        >

          Save Settings

        </button>

      </div>

    </div>

  );

}