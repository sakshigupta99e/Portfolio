// Case files content. Edit this file to update the cards; no component changes needed.
import centricity from './assets/logos/centricity-card.png'
import fiitjeeRed from './assets/logos/fiitjee-card-red.png'
import fiitjeeLight from './assets/logos/fiitjee-card-light.png'

export type Theme = 'dark' | 'light'

export type CaseFile = {
  id: string
  title: string // a line break (\n) here breaks the title on the card
  tags: string[]
  logo?: { src: string; alt: string; width: number; height: number }
  summary: string
  bg: string
  theme: Theme // dark = white text, light = dark text
  btnLine: string // border colour of the card's buttons
  accent?: string // colour of the headings on the back of the card
  href?: string // link for "See the real numbers"; leave empty while the case study isn't ready
  cta?: string // button text; defaults to "See the real numbers"
  comingSoon?: boolean
  // Shown on the back of the card when someone presses "Flip".
  back?: { brief: string; under: string; did: string[]; role: string }
}

export const caseFiles = {
  eyebrow: '— Selected work',
  heading: { plain: 'Four case', italic: 'files.' },
  items: [
    {
      id: 'liquidity',
      title: 'Liquidity\nDashboard',
      tags: ['Discovery', 'Fintech', 'Trust'],
      logo: { src: centricity, alt: 'Centricity', width: 227, height: 47 },
      summary: 'A confusing UX journey prevented the optimum utilisation of funds.',
      bg: '#232323',
      btnLine: '#858585',
      theme: 'dark',
      accent: '#8fb8f5',
      href: '/case-study/liquidity/',
      back: {
        brief: 'Wealth partners were not reallocating idle funds, recurring payments were delayed, and customer support had the most queries.',
        under: 'Wealth partners had no way to see the complete picture of a single family or client. Fragmented information delayed roadmap planning, so funds were left idle.',
        did: [
          'Consolidated the fragmented chunks of information, so partners can see the most invested product & asset class and the upcoming events in the portfolio, to plan the roadmap.',
          'Tested the designs at an early stage to prevent friction.',
          'Validated the problem statement on 3 layers, i.e. Support Tickets, Design Parameters, Business Analysis.',
          'Data from 2 months after launch showed idle-fund allocation improved by an average of 1–2 weeks.',
        ],
        role: 'Solo Designer, worked with Financial PM and developers',
      },
    },
    {
      id: 'inventory',
      title: 'Inventory\nManagement',
      tags: ['Discovery', 'Frameworks', 'Enterprise'],
      logo: { src: fiitjeeRed, alt: 'FIITJEE', width: 228, height: 53 },
      summary: 'Manual work slowed everyone down. We set out to let the system handle the heavy lifting.',
      bg: '#efda3a',
      btnLine: '#ab960d',
      theme: 'light',
      accent: '#8a1410',
      href: '/case-study/inventory',
      back: {
        brief: 'Manual workflows slowed everyone down and created gaps in inventory production & distribution.',
        under: 'Chaotic paper trails and no way to forecast inventory. Friction between centres over availability and returns of goods, and missing or unaccounted inventory.',
        did: [
          'Shaped automated workflows, while still paving the way to migrate manual workflows.',
          'Created workflows for forecasting inventory by collecting data from centres across India.',
          'Worked on the distribution channel to create workflows from National Hub to Centre & from Centre to Students.',
          'Contributed new components to the platform’s design system.',
        ],
        role: 'Solo Designer, working with PM, under guidance of Design Manager',
      },
    },
    {
      id: 'ai-projects',
      title: 'AI\nExploration',
      tags: ['AI Experiments', 'Vibe coded', 'Built with AI'],
      summary: 'I design with AI tools every day. These are products I designed and built end to end with Claude.',
      bg: '#ff9add',
      btnLine: '#c95ea8',
      theme: 'light',
      href: '/ai-exploration/',
      cta: 'Explore Lab',
    },
    {
      id: 'quotient',
      title: 'Glorifire\nQuotient',
      tags: ['Discovery', 'Frameworks', 'Enterprise'],
      logo: { src: fiitjeeLight, alt: 'FIITJEE', width: 228, height: 53 },
      summary: 'All the metrics were present. It was just too scattered to see the full picture.',
      bg: '#0956ca',
      btnLine: '#77a0dd',
      theme: 'dark',
      accent: '#e4ecff',
      href: '/case-study/quotient',
      back: {
        brief: 'We wanted to track the overall teacher performance based on timely completions of chapters, assignments, tests given, etc. All the metrics were present but scattered.',
        under: 'A teacher’s performance is measured on many parameters like goal achievement, revisions, chapter completion, etc. Informing teachers of the criteria they are judged on, and how to improve, was key to this module.',
        did: [
          'Made a new rating scale and percentage grids that give an overview of a teacher’s performance.',
          'Implemented the grids & rating scale in the operations software to manage the teachers’ platform.',
          'Explored several approaches through trial and error to finally arrive here.',
          'Designed with future scope kept in mind, so it can expand into a parameter for appraisals.',
        ],
        role: 'Designer, worked with Financial PM, researched & implemented the design strategy',
      },
    },
  ] as CaseFile[],
}
