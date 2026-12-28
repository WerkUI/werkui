"use client";

/** Sample forms in a preview have no server behind them, so sending one does nothing. */
export function StayOnPage(props: React.ComponentProps<"div">) {
  return <div onSubmit={(e) => e.preventDefault()} {...props} />;
}
