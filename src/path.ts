// "The path" content. Edit this file to update the rows; no component changes needed.
import centricity from './assets/logos/centricity-path.png'
import fiitjee from './assets/logos/fiitjee-path.png'
import matra from './assets/logos/matra.png'

export type PathRole = {
  id: string
  company: string
  logo: { src: string; alt: string; width: number; height: number }
  role: string
  dates: string
}

export const path = {
  eyebrow: '— Three years',
  heading: { plain: 'The', italic: 'path.' },
  // Hidden in Figma for now. Fill in to show it on the right of the heading.
  intro: '',
  items: [
    {
      id: 'centricity',
      company: 'Centricity Wealthtech',
      logo: { src: centricity, alt: 'Centricity', width: 145, height: 40 },
      role: 'Product Designer',
      dates: 'Apr 2025 to Jan 2026',
    },
    {
      id: 'fiitjee',
      company: 'FIITJEE',
      logo: { src: fiitjee, alt: 'FIITJEE', width: 150, height: 35 },
      role: 'Product Designer',
      dates: 'Mar 2023 to Mar 2025',
    },
    {
      id: 'thinkmatra',
      company: 'Thinkmatra Design',
      logo: { src: matra, alt: 'Matra', width: 74, height: 76 },
      role: 'UI UX Designer',
      dates: 'Feb 2022 to Feb 2023',
    },
  ] as PathRole[],
}
