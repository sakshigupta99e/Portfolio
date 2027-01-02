// "Three beliefs" content. Swap the animations here.
//   src:    the file to show. .gif, .png, .jpg, .webp show as an image; .mp4 or .webm play as a looping silent video.
//            'quiet-card' and 'terraces' are the two drawn animations in src/components.
//   poster: still image shown before a video starts, and to people who turn off motion. Optional.
//   ar:     the slot's shape (width / height). Keep it, or match your new file.
//   bg:     colour behind the file.
import belief3 from './assets/beliefs/belief-3.mp4'
import belief3Poster from './assets/beliefs/belief-3.jpg'

export type Belief = {
  num: string
  // One entry per line. Wrap words in *asterisks* to make them bolder.
  title: string[]
  flip?: boolean // media on the left, text on the right
  media: { src: string; poster?: string; ar: string; bg: string; alt: string }
}

export const beliefs = {
  eyebrow: '— How I Work',
  heading: { plain: 'Three', italic: 'Beliefs' },
  items: [
    {
      num: '01',
      title: ['*Find* the problem', '*Behind* the problem.'],
      media: { src: 'quiet-card', ar: '800 / 450', bg: '#fff', alt: 'A notification request is turned down. It is recorded as “Not interested”. What they meant was “You asked before I’d seen anything.”' },
    },
    {
      num: '02',
      title: ['Design the *infrastructure.*', '*The screens sit on top.*'],
      flip: true,
      media: { src: 'terraces', ar: '800 / 450', bg: '#fff', alt: 'Layers for each year settle on a base of colour, type, space and components. Move a point on the base and every layer above follows.' },
    },
    {
      num: '03',
      title: ['*AI as the accelerator*', '*Human as the steering wheel*'],
      media: { src: belief3, poster: belief3Poster, ar: '573 / 363', bg: '#f6f3f7', alt: 'You ask, AI amplifies, you decide.' },
    },
  ] as Belief[],
}
