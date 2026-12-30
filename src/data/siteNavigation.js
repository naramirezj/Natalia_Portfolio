export const siteNavigation = [
  { label: "Home", path: "/" },
  { label: "Engineering", path: "/engineering" },
  { label: "Community & Writing", path: "/writing" },
  { label: "Art", path: "/art" },
  { label: "Recognition", path: "/awards" },
  { label: "About", path: "/about" },
];
export const navLinks = siteNavigation.map(({ label, path }) => ({ id: path, title: label, path }));
