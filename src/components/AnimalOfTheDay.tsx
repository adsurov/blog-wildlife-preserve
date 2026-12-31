type Animal = { name: string; fact: string };

export function AnimalOfTheDay({ animal }: { animal: Animal }) {
  return (
    <section aria-labelledby="animal-title" className="bg-ink px-5 py-20 text-paper md:px-8 md:py-28">
      <p className="font-bold uppercase">Animal of the day</p>
      <h2 id="animal-title" className="mt-4 font-poster text-[22vw] leading-none text-flame uppercase md:text-[17vw]">
        {animal.name}
      </h2>
      <p className="mt-6 max-w-prose text-2xl font-bold">{animal.fact}</p>
    </section>
  );
}
