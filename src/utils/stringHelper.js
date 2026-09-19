const toTitleCase = (string) =>
  string.replaceAll(
    /\b\w+\b/g,
    (text) => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase(),
  );

const toKebabCase = (string) =>
  string
    .replaceAll(/[A-Z]/g, (text) => " " + text.toLowerCase())
    .replaceAll(/(\s)+/g, (text) => "-");
const toLowerFirst = (string) =>
  string.replace(/\w/, (char) => char.toLowerCase());

const camelCaseToSentence = (string) =>
  string
    .replaceAll(/[A-Z]/g, (char) => " " + char.toLowerCase())
    .replace(/\w/, (char) => char.toUpperCase());

export { toTitleCase, toKebabCase, toLowerFirst, camelCaseToSentence };
