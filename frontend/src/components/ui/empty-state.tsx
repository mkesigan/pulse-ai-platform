interface Props {

  title: string;

  description: string;

}

export default function EmptyState({

  title,

  description,

}: Props) {

  return (

    <div

      className="
      bg-white
      dark:bg-slate-800
      border
      border-slate-200
      dark:border-slate-700
      rounded-2xl
      p-12
      text-center
      shadow-sm
      transition-colors
      "

    >

      <h2

        className="
        text-2xl
        font-semibold
        text-slate-900
        dark:text-white
        "

      >

        {title}

      </h2>

      <p

        className="
        text-slate-500
        dark:text-slate-400
        mt-3
        "

      >

        {description}

      </p>

    </div>

  );

}