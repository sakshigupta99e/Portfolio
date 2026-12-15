// "Three beliefs" content. Swap the animations here.
//   src:    the file to show. .gif, .png, .jpg, .webp show as an image; .mp4 or .webm play as a looping silent video.
//   poster: still image shown before a video starts, and to people who turn off motion. Optional.
//   ar:     the slot's shape (width / height). Keep it, or match your new file.
//   bg:     colour behind the file.
import belief1 from './assets/beliefs/belief-1.mp4'
import belief1Poster from './assets/beliefs/belief-1.jpg'
import belief2 from './assets/beliefs/belief-2.mp4'
import belief2Poster from './assets/beliefs/belief-2.jpg'
import belief3 from './assets/beliefs/belief-3.mp4'
import belief3Poster from './assets/beliefs/belief-3.jpg'

export type Belief = {
  num: string
  title: string
  flip?: boolean // media on the left, text on the right
  media: { src: string; poster?: string; ar: string; bg: string; alt: string }
}

export const beliefs = {
  eyebrow: '— How I Work',
  heading: { plain: 'Three', italic: 'Beliefs' },
  items: [
    {
      num: '01',
      title: 'Find the problem behind the problem.',
      media: { src: belief1, poster: belief1Poster, ar: '1600 / 800', bg: '#f9f9f9', alt: 'From ambiguity to clarity: messy signals are organised into one root problem.' },
    },
    {
      num: '02',
      title: 'Design the infrastructure. The screens sit on top.',
      flip: true,
      media: { src: belief2, poster: belief2Poster, ar: '1200 / 676', bg: '#f9f6f9', alt: 'Great design is built on strong foundations: an architecture diagram beside the finished interface.' },
    },
    {
      num: '03',
      title: 'Design with AI.',
      media: { src: belief3, poster: belief3Poster, ar: '2000 / 1074', bg: '#f7f5f8', alt: 'You ask, AI amplifies, you decide.' },
    },
  ] as Belief[],
}
