import { createFileRoute } from '@tanstack/react-router';
import { AnimalOfTheDay } from '../components/AnimalOfTheDay';
import { Hero } from '../components/Hero';
import { RangerCard } from '../components/RangerCard';
import { ReportForm } from '../components/ReportForm';
import { TrailList } from '../components/TrailList';
import { TIME_ZONE } from '../config';
import { animals, ranger, trails } from '../data';
import { animalOfTheDay } from '../lib/animalOfTheDay';
import { today } from '../lib/today';
import { sendReport } from '../report/sendReport';

export const Route = createFileRoute('/')({
  loader: () => ({ date: today(TIME_ZONE) }),
  component: PreservePage,
});

function PreservePage() {
  const { date } = Route.useLoaderData();

  return (
    <>
      <Hero />
      <main>
        <TrailList trails={trails} date={date} />
        <AnimalOfTheDay animal={animalOfTheDay(animals, date)} />
        <section
          id="report"
          aria-labelledby="report-title"
          className="grid gap-12 bg-rust px-5 py-20 text-paper md:grid-cols-2 md:px-8 md:py-28"
        >
          <div className="flex flex-col justify-between gap-12">
            <h2 id="report-title" className="font-poster text-7xl leading-none uppercase lg:text-9xl">
              Report an injured animal
            </h2>
            <RangerCard ranger={ranger} />
          </div>
          <ReportForm onSend={(report) => sendReport({ data: report })} />
        </section>
      </main>
      <footer className="px-5 py-8 md:px-8">
        <p>
          This preserve is made up and reports go nowhere. Lynx photo:{' '}
          <a
            href="https://commons.wikimedia.org/wiki/File:Eurasian_lynx_(13869641574).jpg"
            className="underline underline-offset-4"
          >
            Steve Slater
          </a>
          ,{' '}
          <a href="https://creativecommons.org/licenses/by/2.0/" className="underline underline-offset-4">
            CC BY 2.0
          </a>
          , background removed. Ranger photo:{' '}
          <a href="https://stocksnap.io/photo/people-girl-HQR8BJFZID" className="underline underline-offset-4">
            Anthony Tran
          </a>
          , CC0.
        </p>
      </footer>
    </>
  );
}
