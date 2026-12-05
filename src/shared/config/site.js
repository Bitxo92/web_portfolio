// Single source for identity and contact details used across features.
export const site = {
  name: "Alejandro Patiño",
  role: "Full stack developer",
  email: "alexpatino1992@gmail.com",
  cvUrl: "/AlejandroPatino_SoftwareDeveloperCV.pdf",
  year: new Date().getFullYear(),
};

export const contactChannels = [
  {
    id: "email",
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "Alejandro M. Patiño García",
    href: "https://www.linkedin.com/in/alejandro-m-pati%C3%B1o-garcia-41b000309/",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Bitxo92",
    href: "https://github.com/Bitxo92",
    external: true,
  },
];
