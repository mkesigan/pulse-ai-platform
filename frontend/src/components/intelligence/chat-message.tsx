interface ChatMessageProps {

  role:
    | "user"
    | "assistant";

  content: string;

}

export default function ChatMessage({

  role,

  content,

}: ChatMessageProps) {

  return (

    <div

      className={`
      flex
      ${
        role === "user"
        ? "justify-end"
        : "justify-start"
      }
      `}

    >

      <div

        className={`
        max-w-3xl
        rounded-2xl
        p-4
        shadow-sm
        ${
          role === "user"

          ? "bg-blue-600 text-white"

          : `
            bg-white
            dark:bg-slate-800
            border
            border-slate-200
            dark:border-slate-700
            text-slate-800
            dark:text-slate-200
            `
        }
        `}

      >

        <div
          className="
          text-xs
          font-semibold
          mb-2
          opacity-70
          "
        >

          {
            role === "user"
            ? "You"
            : "PulseAI"
          }

        </div>

        <p
          className="
          whitespace-pre-wrap
          leading-7
          "
        >
          {content}
        </p>

      </div>

    </div>

  );

}