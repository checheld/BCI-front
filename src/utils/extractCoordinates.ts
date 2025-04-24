export const extractCoordinates = (url: string | undefined): { lat: string; lng: string } => {
  if (!url) {
    return { lat: '', lng: '' };
  }

  const regex = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/;
  const match = regex.exec(url);
  if (match) {
    return { lat: match[1], lng: match[2] };
  }

  const regex2 = /@(-?\d+\.\d+),(-?\d+\.\d+)/;
  const match2 = regex2.exec(url);
  if (match2) {
    return { lat: match2[1], lng: match2[2] };
  }

  return { lat: '', lng: '' };
};
