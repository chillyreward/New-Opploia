export function Logo() {
  return (
    <div className="flex flex-col items-center justify-center select-none cursor-pointer">
      <div className="relative inline-flex items-center">
        {/* Roof accent over the first 'O' */}
        <svg
          className="absolute -top-3 left-[0.2rem] w-6 h-3 text-oppolia-accent"
          viewBox="0 0 24 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 1L1 10M12 1L23 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-serif text-3xl font-light tracking-[0.2em] text-white">
          OPOLIA
        </span>
      </div>
      <span className="text-[9px] font-sans font-semibold tracking-[0.4em] text-oppolia-accent mt-0.5 ml-1">
        WOODWORTHS
      </span>
    </div>
  );
}
