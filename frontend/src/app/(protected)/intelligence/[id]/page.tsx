"use client";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ArrowLeft,
  Copy,
  Trash2,
  MessageSquare,
  Calendar,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  useConversation,
} from "@/hooks/use-conversation";

import {
  deleteConversation,
} from "@/services/conversations";

export default function ConversationDetailPage() {

  const router =
    useRouter();

  const params =
    useParams();

  const id =
    Number(
      params.id
    );

  const conversation =
    useConversation(
      id
    );

  async function handleDelete() {

    const confirmed =
      window.confirm(
        "Delete this conversation?"
      );

    if (!confirmed)
      return;

    try {

      await deleteConversation(
        id
      );

      toast.success(
        "Conversation deleted."
      );

      router.push(
        "/intelligence"
      );

    } catch (error) {

      console.error(
        error
      );

      toast.error(
        "Failed to delete conversation."
      );

    }

  }

  function handleCopy() {

    if (
      !conversation.data
    )
      return;

    navigator.clipboard.writeText(
      conversation.data.answer
    );

    toast.success(
      "Answer copied."
    );

  }

  if (
    conversation.isLoading
  ) {

    return (

      <div
        className="
        flex
        items-center
        justify-center
        h-[60vh]
        "
      >

        <div
          className="
          text-lg
          text-slate-500
          dark:text-slate-400
          "
        >
          Loading conversation...
        </div>

      </div>

    );

  }

  if (
    conversation.isError ||
    !conversation.data
  ) {

    return (

      <div
        className="
        max-w-4xl
        mx-auto
        py-16
        text-center
        "
      >

        <h1
          className="
          text-3xl
          font-bold
          text-red-600
          "
        >
          Conversation Not Found
        </h1>

        <p
          className="
          mt-4
          text-slate-500
          dark:text-slate-400
          "
        >
          The requested conversation does not exist.
        </p>

        <button

          onClick={() =>
            router.push(
              "/intelligence"
            )
          }

          className="
          mt-8
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-6
          py-3
          rounded-xl
          transition
          "

        >
          Back to Intelligence
        </button>

      </div>

    );

  }

  const data =
    conversation.data;

  return (

    <div
      className="
      max-w-5xl
      mx-auto
      space-y-8
      "
    >

      {/* Header */}

      <div
        className="
        flex
        flex-col
        lg:flex-row
        lg:items-center
        lg:justify-between
        gap-4
        "
      >

        <div>

          <button

            onClick={() =>
              router.push(
                "/intelligence"
              )
            }

            className="
            flex
            items-center
            gap-2
            text-blue-600
            dark:text-blue-400
            hover:underline
            mb-4
            "

          >

            <ArrowLeft
              size={18}
            />

            Back to Intelligence

          </button>

          <h1
            className="
            text-4xl
            font-bold
            text-slate-900
            dark:text-white
            "
          >
            Conversation Details
          </h1>

          <p
            className="
            text-slate-500
            dark:text-slate-400
            mt-2
            "
          >
            Review a previous AI market intelligence session.
          </p>

        </div>

        <div
          className="
          flex
          gap-3
          "
        >

          <button

            onClick={
              handleCopy
            }

            className="
            flex
            items-center
            gap-2
            px-5
            py-2.5
            rounded-xl
            bg-slate-200
            dark:bg-slate-700
            hover:bg-slate-300
            dark:hover:bg-slate-600
            transition
            "

          >

            <Copy
              size={18}
            />

            Copy

          </button>

          <button

            onClick={
              handleDelete
            }

            className="
            flex
            items-center
            gap-2
            px-5
            py-2.5
            rounded-xl
            bg-red-600
            hover:bg-red-700
            text-white
            transition
            "

          >

            <Trash2
              size={18}
            />

            Delete

          </button>

        </div>

      </div>

      {/* Question */}

      <div
        className="
        bg-white
        dark:bg-slate-800
        border
        border-slate-200
        dark:border-slate-700
        rounded-2xl
        shadow-sm
        p-6
        "
      >

        <div
          className="
          flex
          items-center
          gap-2
          mb-4
          "
        >

          <MessageSquare
            size={20}
            className="
            text-blue-600
            "
          />

          <h2
            className="
            text-xl
            font-bold
            text-slate-900
            dark:text-white
            "
          >
            Question
          </h2>

        </div>

        <div
          className="
          rounded-xl
          bg-blue-50
          dark:bg-slate-700
          p-5
          text-slate-800
          dark:text-slate-100
          "
        >

          {data.question}

        </div>

      </div>

      {/* AI Answer */}

      <div
        className="
        bg-white
        dark:bg-slate-800
        border
        border-slate-200
        dark:border-slate-700
        rounded-2xl
        shadow-sm
        p-6
        "
      >

        <h2
          className="
          text-xl
          font-bold
          mb-4
          text-slate-900
          dark:text-white
          "
        >
          AI Analysis
        </h2>

        <div
          className="
          leading-8
          whitespace-pre-wrap
          text-slate-700
          dark:text-slate-300
          "
        >

          {data.answer}

        </div>

      </div>

      {/* Metadata */}

      <div
        className="
        bg-white
        dark:bg-slate-800
        border
        border-slate-200
        dark:border-slate-700
        rounded-2xl
        shadow-sm
        p-6
        "
      >

        <div
          className="
          flex
          items-center
          gap-3
          "
        >

          <Calendar
            size={18}
            className="
            text-slate-500
            "
          />

          <span
            className="
            text-slate-600
            dark:text-slate-300
            "
          >

            Created:

            {" "}

            {
              new Date(
                data.created_at
              ).toLocaleString()
            }

          </span>

        </div>

      </div>

    </div>

  );

}