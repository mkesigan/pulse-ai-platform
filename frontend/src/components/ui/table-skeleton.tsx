export default function TableSkeleton() {
  return (
    <div
      className="
      animate-pulse
      space-y-3
      "
    >
      {Array.from({
        length: 6,
      }).map(
        (_, index) => (
          <div
            key={index}
            className="
            h-14
            rounded-xl
            bg-slate-200
            dark:bg-slate-700
            "
          />
        )
      )}
    </div>
  );
}