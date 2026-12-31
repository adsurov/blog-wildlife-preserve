import { OPENING_HOURS, PRESERVE_NAME } from '../config';

export function Hero() {
  return (
    <header className="relative isolate flex min-h-svh flex-col justify-between overflow-hidden p-5 md:p-8">
      <div className="z-20 flex justify-between gap-4 font-bold uppercase">
        <p>Wildlife preserve</p>
        <p className="text-right">Open {OPENING_HOURS}</p>
      </div>

      <h1 className="absolute inset-x-0 top-20 -z-10 text-center font-poster text-[46vw] leading-[0.98] text-rust uppercase md:top-[14svh] md:text-[min(25vw,72svh)] md:whitespace-nowrap">
        {PRESERVE_NAME}
      </h1>
      <img
        src="/lynx.webp"
        alt="A lynx sitting and looking to the side"
        width={809}
        height={1290}
        fetchPriority="high"
        className="absolute bottom-0 left-1/2 -z-10 h-[56svh] w-auto max-w-none -translate-x-1/2 md:h-[76svh]"
      />

      <div className="z-20 flex items-end justify-between gap-4 font-bold uppercase">
        <a href="#report" className="bg-ink px-5 py-4 text-paper hover:bg-rust focus-visible:outline-ink">
          Report an injured animal
        </a>
        <a href="#trails" className="bg-paper px-5 py-4 underline underline-offset-4 hover:text-rust">
          Trails today
        </a>
      </div>
    </header>
  );
}
