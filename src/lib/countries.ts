import iso from "i18n-iso-countries";
import english from "i18n-iso-countries/langs/en.json";

iso.registerLocale(english);
const priority = ["United States", "United Kingdom", "Canada", "Australia"];
export const countries = Array.from(
  new Set([
    ...priority,
    ...Object.values(iso.getNames("en", { select: "official" })).sort(),
  ]),
);
