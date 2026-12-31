import { useState } from 'react';

type Ranger = { firstName?: string; lastName?: string; photoUrl?: string };

export function RangerCard({ ranger }: { ranger: Ranger }) {
  const { firstName, lastName, photoUrl } = ranger;
  const [photoFailed, setPhotoFailed] = useState(false);
  const name = [firstName, lastName].filter(Boolean).join(' ') || 'Name not set';

  // The photo can fail before React starts listening for errors.
  function checkPhoto(image: HTMLImageElement | null) {
    if (image?.complete && image.naturalWidth === 0) setPhotoFailed(true);
  }

  function renderPhoto() {
    if (photoUrl && !photoFailed) {
      return (
        <img
          ref={checkPhoto}
          src={photoUrl}
          alt={`Photo of ${name}`}
          onError={() => setPhotoFailed(true)}
          className="size-full object-cover"
        />
      );
    }
    if (firstName && lastName) {
      return <span>{firstName[0] + lastName[0]}</span>;
    }
    return (
      <span role="img" aria-label="No photo">
        ?
      </span>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <div className="grid size-20 shrink-0 place-items-center overflow-hidden bg-ink font-poster text-4xl">
        {renderPhoto()}
      </div>
      <div className="font-bold">
        <p>Ranger on duty</p>
        <p className="text-2xl">{name}</p>
      </div>
    </div>
  );
}
