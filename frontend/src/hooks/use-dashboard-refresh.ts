import {
  useEffect,
} from "react";

export function useDashboardRefresh(
  refresh:
    () => Promise<void>,
  interval:
    number
) {
  useEffect(() => {
    refresh();

    const id =
      setInterval(
        refresh,
        interval * 1000
      );

    return () =>
      clearInterval(id);
  }, [
    refresh,
    interval,
  ]);
}