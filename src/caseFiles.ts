// Case files content. Edit this file to update the cards; no component changes needed.

export type Theme = 'dark' | 'light'

export type CaseFile = {
  id: string
  title: string
  tags: string[]
  /** Until the sharp SVG logos are exported from Figma, `text` shows a typeset stand-in. Set `src` to use an image. */
  logo?: { text: string; cls?: string; src?: string; width?: number; height?: number }
  summary: string
  bg: string
  theme: Theme // dark = white text, light = dark text
  accent?: string // colour of the headings on the back of the card
  href?: string // link for "See the real numbers"; leave empty while the case study isn't ready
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
      title: 'Liquidity Dashboard',
      tags: ['Discovery', 'Fintech', 'Trust'],
      logo: { text: 'Centricity' },
      summary: 'Confusing UX Journey prevented the optimum utilisation of funds.',
      bg: '#232323',
      theme: 'dark',
      accent: '#8fb8f5',
      href: '',
      back: {
        brief: 'Wealth partners are not re-alloting the idle funds, delayed in recurring-payments, customer support had maximum queries.',
        under: 'Wealth Partners had no way to see the complete a picture of a single family/client. Fragmented information delayed road map planning hence funds were left idle.',
        did: [
          'Consolidated the fragmented chunks of information, so partners can see the most invested product & asset class, what are the upcoming events in the portfolio to plan the roadmap.',
          'Tested the designs in early stage to preventing frictions.',
          'Validated the problem statement on 3 layers ie. Support Tickets, Design Parameters, Business Analysis.',
          '2 month post launch data showed improvement in idle funds allocation by an avg of 1-2 week.',
        ],
        role: 'Solo Designer, worked with Financial PM and devepolers',
      },
    },
    {
      id: 'inventory',
      title: 'Inventory Mgmt',
      tags: ['Discovery', 'Frameworks', 'Enterprise'],
      logo: { text: 'FIITJEE', cls: 'red' },
      summary: 'Manual work slowed everyone down. We set out to let the system handle the heavy lifting.',
      bg: '#fff0c4',
      theme: 'light',
      accent: '#b3261e',
      href: '',
      back: {
        brief: 'Manual workflows slowed everyone down, created gaps in inventory production & distribution.',
        under: 'A lot of chaotic paper trails, no way to check forecasting of inventory. Friction between centres for availability and returns of goods, missing and unaccounted inventory.',
        did: [
          'Shaped automated workflows, while still paving path for migration of manual workflows.',
          'Created workflows for forecasting of inventory through collection of data from centres PAN India.',
          'Worked on the distribution channel to create workflows from National Hub to Centre & from Centre to Students.',
          'Contributed new components to Design System of the platform.',
        ],
        role: 'Solo Designer, working with PM, under guidance of Design Manager',
      },
    },
    {
      id: 'ai-projects',
      title: 'AI Projects',
      tags: ['AI Experiments', 'Vibe coded', 'Built with AI'],
      summary: 'I design with AI tools every day. These are products I designed and built end to end with Claude',
      bg: '#ffecf9',
      theme: 'light',
      comingSoon: true,
    },
    {
      id: 'quotient',
      title: 'Glorifire Quotient',
      tags: ['Discovery', 'Frameworks', 'Enterprise'],
      logo: { text: 'FIITJEE' },
      summary: 'All Metrics were present. It was just too scattered to see the full picture.',
      bg: '#0956ca',
      theme: 'dark',
      accent: '#e4ecff',
      href: '',
      back: {
        brief: 'We wanted to track the overall teacher performance based on timely completions of chapters, assignments, test given etc. All the metrics were present but scattered.',
        under: 'A teachers performance is measured on many parameters like goal achievement, revisions, chapter completion etc. Informing teachrs on what criteria they are judged & how to improve it was key to this module.',
        did: [
          'Made new rating scale and percentage grids and gave a overview performance of a teacher.',
          'Implemented the grids & rating scale in the operations software to manage the teachers platform.',
          'Explored several hit & trial methods to finally arrive here.',
          'Designed with future scope kept in mind, to expand it into appraisal consideration parameter.',
        ],
        role: 'Designer, worked with Financial PM, researched & implemented Design strategy',
      },
    },
  ] as CaseFile[],
}
