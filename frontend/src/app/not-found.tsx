import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="
      min-h-screen
      flex
      flex-col
      items-center
      justify-center
      gap-6
      "
    >
      <h1 className="text-8xl font-bold">
        404
      </h1>

      <p className="text-slate-500">
        Page not found.
      </p>

      <Link
        href="/dashboard"
        className="
        bg-blue-600
        text-white
        px-5
        py-3
        rounded-xl
        "
      >
        Back to Dashboard
      </Link>
    </div>
  );
}