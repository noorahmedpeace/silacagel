/**
 * Catalogue wording for display. A dash between two numbers reads as a range,
 * any other spaced dash becomes a comma. Data files keep their own wording, so
 * form values and structured data are not touched.
 */
export function tidy(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/(\d[\d.]*(?: ?k?g)?) - (?=\d)/g, "$1 to ")
    .replace(/\s*\u00b7\s*/g, ", ")
    .replace(/ - /g, ", ");
}
