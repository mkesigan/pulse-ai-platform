interface SearchBarProps {

  value: string;

  onChange: (
    value: string
  ) => void;

  placeholder?: string;

}

export default function SearchBar({

  value,

  onChange,

  placeholder = "Search...",

}: SearchBarProps) {

  return (

    <input

      type="text"

      value={value}

      placeholder={placeholder}

      onChange={(e) =>
        onChange(
          e.target.value
        )
      }

      className="
      w-full
      md:w-80
      px-4
      py-3
      border
      border-slate-300
      dark:border-slate-600
      rounded-xl
      bg-white
      dark:bg-slate-800
      text-slate-900
      dark:text-white
      placeholder:text-slate-400
      dark:placeholder:text-slate-500
      focus:outline-none
      focus:ring-2
      focus:ring-blue-500
      transition-colors
      "

    />

  );

}