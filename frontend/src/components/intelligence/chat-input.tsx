"use client";

interface ChatInputProps {

  value: string;

  onChange: (
    value: string
  ) => void;

  onSubmit: () => void;

  loading?: boolean;

}

export default function ChatInput({

  value,

  onChange,

  onSubmit,

  loading = false,

}: ChatInputProps) {

  return (

    <div
      className="
      bg-white
      dark:bg-slate-800
      border
      border-slate-200
      dark:border-slate-700
      rounded-2xl
      p-4
      shadow-sm
      transition-colors
      "
    >

      <textarea

        value={value}

        onChange={(e) =>
          onChange(
            e.target.value
          )
        }

        placeholder="
Ask PulseAI anything about the market...
"

        className="
        w-full
        h-32
        resize-none
        outline-none
        bg-transparent
        text-slate-700
        dark:text-slate-200
        placeholder:text-slate-400
        dark:placeholder:text-slate-500
        "

      />

      <div
        className="
        flex
        justify-end
        mt-4
        "
      >

        <button

          onClick={
            onSubmit
          }

          disabled={
            loading
          }

          className="
          bg-blue-600
          hover:bg-blue-700
          disabled:opacity-60
          text-white
          px-6
          py-2
          rounded-xl
          transition
          "

        >

          {
            loading
            ? "Thinking..."
            : "Ask AI"
          }

        </button>

      </div>

    </div>

  );

}