import * as React from "react";

type DivProps = React.HTMLAttributes<HTMLDivElement> & {
  asChild?: boolean;
};

export const Card = React.forwardRef<HTMLDivElement, DivProps>(function Card(
  { className = "", ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={
        "rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/50 " +
        className
      }
      {...props}
    />
  );
});

export const CardHeader = React.forwardRef<HTMLDivElement, DivProps>(function CardHeader(
  { className = "", ...props },
  ref
) {
  return (
    <div ref={ref} className={"p-0 " + className} {...props} />
  );
});

export const CardContent = React.forwardRef<HTMLDivElement, DivProps>(function CardContent(
  { className = "", ...props },
  ref
) {
  return (
    <div ref={ref} className={"p-0 " + className} {...props} />
  );
});

export const CardFooter = React.forwardRef<HTMLDivElement, DivProps>(function CardFooter(
  { className = "", ...props },
  ref
) {
  return (
    <div ref={ref} className={"p-0 " + className} {...props} />
  );
});


