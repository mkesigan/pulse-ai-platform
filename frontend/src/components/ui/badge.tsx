interface BadgeProps {

  children: React.ReactNode;

  variant?:
    | "success"
    | "warning"
    | "danger"
    | "info";

}

export default function Badge({

  children,

  variant = "info",

}: BadgeProps) {

  const colors = {

    success:
      "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300",

    warning:
      "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300",

    danger:
      "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300",

    info:
      "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300",

  };

  return (

    <span

      className={`
        inline-flex
        items-center
        px-3
        py-1
        rounded-full
        text-xs
        font-medium
        transition-colors
        ${colors[variant]}
      `}

    >

      {children}

    </span>

  );

}