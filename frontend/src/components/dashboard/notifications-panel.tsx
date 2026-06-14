interface Props {

  data: any[];

}

export default function NotificationsPanel({

  data

}: Props) {

  return (

    <div
      className="
      border
      border-slate-200
      dark:border-slate-700
      bg-white
      dark:bg-slate-800
      rounded-xl
      p-4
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
        Recent Notifications
      </h2>

      {

        data.map(

          (
            item: any
          ) => (

            <div

              key={
                item.id
              }

              className="
              border-b
              border-slate-200
              dark:border-slate-700
              py-3
              "

            >

              <div className="flex justify-between items-center">
                <p
                  className="
                  font-semibold
                  text-slate-900
                  dark:text-white
                  "
                >
                  {item.symbol}
                </p>

                {!item.is_read && (
                  <span
                    className="
                    text-xs
                    px-2
                    py-1
                    rounded-full
                    bg-blue-100
                    text-blue-700
                    dark:bg-blue-900/40
                    dark:text-blue-300
                    "
                  >
                    New
                  </span>
                )}
              </div>

              <p
                className="
                text-slate-600
                dark:text-slate-300
                mt-1
                "
              >
                {item.message}
              </p>

            </div>

          )

        )

      }

    </div>

  );

}