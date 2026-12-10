export const site = {
  url: 'https://me.fornoxys.com',
  email: 'wythehuang@icloud.com',
  github: { label: 'github.com/WytheHuang', url: 'https://github.com/WytheHuang' },
  linkedin: { label: 'linkedin.com/in/raymondh1219', url: 'https://www.linkedin.com/in/raymondh1219' },
  // Drives the bar on the home page. Set `end` ("YYYY-MM") when the on-call
  // duty ends; null means it runs up to the month of the build.
  oncall: { start: '2023-04', end: null as string | null },
} as const;
