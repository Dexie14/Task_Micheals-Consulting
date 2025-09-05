const RoundLoader = ({
  className,
  loaderClass,
}: {
  className?: string;
  loaderClass?: string;
}) => {
  return (
    <div className={`flex items-center justify-center my-5 ${className}`}>
      <div
        className={`animate-spin rounded-full h-7 w-7 border-t-2 border-b-2 ${loaderClass}`}
      ></div>
    </div>
  );
};

export default RoundLoader;
