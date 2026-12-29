type ContainerProps = { children: React.ReactNode; className?: string };

/** Centres content in the design's 1248px column. */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1296px] px-6 ${className}`}>
      {children}
    </div>
  );
}
