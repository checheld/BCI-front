const toCamelCase = (str: string) => str
  .replaceAll(/_./g, match => match.charAt(1).toUpperCase())
  .replace(/^[A-Z]/, match => match.toLowerCase());

/**
 * Converts the keys of an object from snake_case or other formats to camelCase.
 *
 * Iterates over the keys of the provided object and converts each key
 * to camelCase. The values associated with the keys are copied
 *  to the new object with the converted keys.
 *
 * @param obj - The object whose keys are to be converted to camelCase.
 * @returns A new object with all keys converted to camelCase.
 *
 * @example
 * ```typescript
 * const snakeCaseObject = {
 *   first_name: "John",
 *   last_name: "Doe"
 * };
 *
 * const camelCaseObject = convertKeysToCamelCase(snakeCaseObject);
 * console.log(camelCaseObject);
 * // Output: { firstName: "John", lastName: "Doe" }
 * ```
 */
export const convertKeysToCamelCase = (
  obj: Record<string, unknown>,
): Record<string, unknown> => {
  const newObj: Record<string, unknown> = {};
  for (const key in obj) {
    if (Object.hasOwn(obj, key)) {
      const camelCaseKey = toCamelCase(key);
      newObj[camelCaseKey] = obj[key];
    }
  }

  return newObj;
};
