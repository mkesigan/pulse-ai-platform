import { cn } from "@/lib/utils";

interface CardProps {

  children: React.ReactNode;

  className?: string;

}

export function Card({

  children,

  className,

}: CardProps) {

  return (

    <div

      className={cn(

        `
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-700
        bg-white
        dark:bg-slate-800
        shadow-sm
        hover:shadow-lg
        transition-all
        duration-200
        p-6
        `,

        className

      )}

    >

      {children}

    </div>

  );

}