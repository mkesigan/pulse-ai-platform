"use client";

export default function ErrorPage({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      "
    >
      <div className="text-center">
        <h1 className="text-5xl font-bold">
          Oops!
        </h1>

        <p className="mt-3">
          Something unexpected happened.
        </p>

        <button
          onClick={() => reset()}
          className="
          mt-6
          bg-blue-600
          text-white
          px-5
          py-3
          rounded-xl
          "
        >
          Try Again
        </button>
      </div>
    </div>
  );
}