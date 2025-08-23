import { cn } from "../lib/utils";

const Wrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "mx-auto px-6 sm:max-w-xl md:max-w-2xl md:px-10 lg:max-w-3xl lg:px-12 xl:max-w-6xl xl:px-16",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Wrapper;
