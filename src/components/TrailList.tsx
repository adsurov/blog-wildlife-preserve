import { type Trail, trailStatus } from '../lib/trailStatus';

export function TrailList({ trails, date }: { trails: Trail[]; date: string }) {
  return (
    <section id="trails" aria-labelledby="trails-title" className="px-5 py-20 md:px-8 md:py-28">
      <h2 id="trails-title" className="font-bold uppercase">
        Trails today
      </h2>
      <ul className="mt-6 border-t-2">
        {trails.map((trail) => (
          <li
            key={trail.name}
            className="grid items-baseline gap-x-8 border-b-2 py-5 md:grid-cols-[1fr_6rem_18rem]"
          >
            <h3 className="font-poster text-6xl uppercase md:text-8xl">{trail.name}</h3>
            <p className="font-bold">{trail.km} km</p>
            <p className="font-bold">{trailStatus(trail, date)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
