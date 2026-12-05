// Tech logos exported from the Figma "Tech icons" set, keyed by file name (e.g. "react").
const files = import.meta.glob("../../assets/tech/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

export const techIcons = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop().replace(".svg", ""), url])
);
