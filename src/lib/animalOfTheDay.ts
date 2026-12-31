const DAY = 24 * 60 * 60 * 1000;

/** Takes the next item every day and starts again after the last one. */
export function animalOfTheDay<T>(animals: T[], date: string): T {
  const dayNumber = Date.parse(date) / DAY;
  return animals[dayNumber % animals.length];
}
