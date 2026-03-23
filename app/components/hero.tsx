//#f8fafc

export default function Hero() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12 md:flex-row md:items-center md:gap-16 md:px-10 md:py-16">
      <div className="flex-1 flex flex-col gap-6">
        <h2 className="text-balance font-extrabold leading-none text-3xl sm:text-4xl md:text-5xl">
          TOP SCORER TO THE FINAL MATCH
        </h2>
        <p className="max-w-prose text-sm text-zinc-700 sm:text-base">
          The EuroLeague Finals Top Scorer is the individual award for the
          player that gained the highest points in the EuroLeague Finals.
        </p>
        <button className="w-full rounded-md bg-black px-5 py-3 text-sm font-bold uppercase tracking-wide text-white sm:w-fit cursor-pointer">
          CONTINUE READING
        </button>
      </div>
      <div className="flex-1">
        <img
          src="/assets/basketball.png"
          alt="Basketball player"
          className="mx-auto w-full max-w-md grayscale md:max-w-full"
        />
      </div>
    </div>
  );
}
