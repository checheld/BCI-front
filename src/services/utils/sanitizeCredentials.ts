/**
 * Parses any string by removing all spaces and converting to lowercase.
 *
 * @param credential - The string to parse.
 * @returns The parsed string.
 */
export const parseCredential = (credential: string) => {
  // remove all whitespace characters and convert to lowercase
  const parsedCredential = credential.replaceAll(/\s+/g, '').toLowerCase();

  return parsedCredential;
};
