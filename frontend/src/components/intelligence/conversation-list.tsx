"use client";

import Link from "next/link";

interface Conversation {

  id: number;

  question: string;

  created_at: string;

}

export default function ConversationList({

  conversations,

}: {

  conversations:
    Conversation[];

}) {

  return (

    <div

      className="
      bg-white
      dark:bg-slate-800
      rounded-2xl
      border
      border-slate-200
      dark:border-slate-700
      shadow-sm
      p-5
      transition-colors
      "

    >

      <h2

        className="
        text-xl
        font-bold
        mb-5
        text-slate-900
        dark:text-white
        "

      >

        Previous Conversations

      </h2>

      <div
        className="
        space-y-3
        "
      >

        {

          conversations.length === 0

          ? (

            <div
              className="
              text-sm
              text-slate-500
              dark:text-slate-400
              "
            >
              No previous conversations.
            </div>

          )

          : (

            conversations.map(
              (
                item
              ) => (

                <Link

                  key={
                    item.id
                  }

                  href={
                    `/intelligence/${item.id}`
                  }

                  className="
                  block
                  border
                  border-slate-200
                  dark:border-slate-700
                  rounded-xl
                  p-3
                  hover:bg-slate-50
                  dark:hover:bg-slate-700
                  transition
                  "

                >

                  <div

                    className="
                    font-semibold
                    text-slate-800
                    dark:text-slate-100
                    line-clamp-2
                    "

                  >

                    {
                      item.question
                    }

                  </div>

                  <div

                    className="
                    text-xs
                    text-slate-500
                    dark:text-slate-400
                    mt-2
                    "

                  >

                    {

                      new Date(
                        item.created_at
                      ).toLocaleString()

                    }

                  </div>

                </Link>

              )

            )

          )

        }

      </div>

    </div>

  );

}