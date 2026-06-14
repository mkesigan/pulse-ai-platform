"use client";

import {useState,} from "react";

import {askAI,} from "@/services/intelligence";

import {useConversations,} from "@/hooks/use-conversations";

import ConversationList from "@/components/intelligence/conversation-list";

import toast from "react-hot-toast";

import ReactMarkdown from "react-markdown";


export default function IntelligencePage() {

  const [question,
         setQuestion] =
    useState("");

  const [response,
         setResponse] =
    useState<any>(null);

  const [loading,
         setLoading] =
    useState(false);

  const conversations =
    useConversations();

  const ask = async () => {

    if (
      !question.trim()
    )
      return;

    try {

      setLoading(
        true
      );

      const result =
        await askAI(
          question
        );

      console.log(
        result
      );

      setResponse(
        result
      );

    } catch (error) {

      console.error(
        error
      );

      toast.error(
        "Failed to get AI response."
      );

    } finally {

      setLoading(
        false
      );

    }

  };

  return (

    <div
      className="
      max-w-7xl
      mx-auto
      grid
      grid-cols-1
      lg:grid-cols-3
      gap-8
      "
    >

      {/* Left Main Area */}

      <div
        className="
        lg:col-span-2
        space-y-6
        "
      >

        <div>

          <h1
            className="
            text-4xl
            font-bold
            text-slate-900
            dark:text-white
            "
          >
            Intelligence Center
          </h1>

          <p
            className="
            text-slate-500
            dark:text-slate-400
            mt-2
            "
          >
            AI-powered market intelligence and investment research assistant.
          </p>

        </div>

        {/* Input Card */}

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
          transition-colors
          "
        >

          <textarea
            value={question}
            onChange={(e) =>
              setQuestion(
                e.target.value
              )
            }
            className="
            w-full
            h-36
            resize-none
            border
            border-slate-300
            dark:border-slate-600
            rounded-xl
            p-4
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            placeholder:text-slate-400
            dark:placeholder:text-slate-500
            outline-none
            focus:ring-2
            focus:ring-blue-500
            "
            placeholder="
            Ask a market intelligence question...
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
              onClick={ask}
              disabled={loading}
              className="
              bg-blue-600
              hover:bg-blue-700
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

        {/* AI Response */}

        {response && (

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
            space-y-8
            transition-colors
            "
          >

            <div>

              <h2
                className="
                text-xl
                font-bold
                mb-3
                "
              >
                Your Question
              </h2>

              <div
                className="
                bg-blue-50
                dark:bg-slate-700
                rounded-xl
                p-4
                text-slate-900
                dark:text-white
                "
              >
                {response.answer.question}
              </div>

            </div>

            <div>

              <div
                className="
                flex
                justify-between
                items-center
                mb-3
                "
              >

                <h2
                  className="
                  text-xl
                  font-bold
                  "
                >
                  AI Analysis
                </h2>

                <button

                  onClick={() => {

                    navigator.clipboard.writeText(
                      response.answer.answer
                    );

                    toast.success(
                      "Copied to clipboard."
                    );

                  }}

                  className="
                  text-sm
                  px-3
                  py-1
                  rounded-lg
                  bg-slate-100
                  dark:bg-slate-700
                  hover:bg-slate-200
                  dark:hover:bg-slate-600
                  transition
                  "

                >
                  Copy
                </button>

              </div>

              <div
                className="
                leading-8
                text-slate-700
                dark:text-slate-300
                "
              >
                {response.answer.answer}
              </div>

            </div>

            <div>

              <h2
                className="
                text-xl
                font-bold
                mb-3
                "
              >
                Source Articles
              </h2>

              <ul
                className="
                space-y-3
                "
              >

                {response.answer.sources.map(
                  (
                    source: any,
                    index: number
                  ) => (

                    <li
                      key={index}
                      className="
                      border
                      border-slate-200
                      dark:border-slate-700
                      rounded-xl
                      p-3
                      bg-slate-50
                      dark:bg-slate-900
                      "
                    >

                      <div
                        className="
                        font-semibold
                        text-blue-700
                        dark:text-blue-400
                        "
                      >
                        {source.symbol}
                      </div>

                      <a

                        href={
                          source.url ??
                          "#"
                        }

                        target="_blank"

                        rel="noopener noreferrer"

                        className="
                        text-sm
                        text-blue-600
                        dark:text-blue-400
                        hover:underline
                        mt-1
                        block
                        "

                      >

                        {source.title}

                      </a>

                    </li>

                  )
                )}

              </ul>

            </div>

          </div>

        )}

      </div>

      {/* Right Sidebar */}

      <div
        className="
        space-y-6
        lg:mt-24
        "
      >

        <ConversationList
          conversations={
            conversations.data ??
            []
          }
        />

      </div>

    </div>

  );

}