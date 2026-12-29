// Hero content. Edit this file to update the hero; no component changes needed.

import photo from './assets/photo.jpg'

// The PDF in public/. "Resume" opens it in the browser's own viewer; "Download resume" saves it.
const resume = '/Sakshi-Gupta-Product-Designer-Resume.pdf'

export const hero = {
  name: 'Sakshi Gupta',
  status: 'Open to Design Roles',
  nav: [
    { label: 'About', href: '/about/' },
    { label: 'Resume', href: resume, newTab: true },
  ],
  headline: { line1: 'Designing', line2: 'experiences for', boxed: 'Humans', line3: 'that feel', highlight: 'obvious' },
  sub: 'Over 3.5 yrs of designing, I combine craft, systems thinking & AI to make the experience smooth',
  ctaPrimary: { label: 'Go straight to work', href: '#work' },
  ctaSecondary: { label: 'Download resume', href: resume },
  photo,
  video: '', // set to the 60-second video file once it exists, e.g. '/hello.mp4'
  videoCaption: 'The human behind the pixels', // line under the photo; empty = no line
  // Clicking the tag cycles through these design tokens and restyles your name.
  // `ink` colours the animated name; a token without it shows a still name styled by `cls` instead.
  tokens: [
    { a: 'Interface', b: 'surface', swatch: '#ffffff', ink: '#000' },
    { a: 'Colour', b: 'plum-600', swatch: '#860044', ink: '#860044' },
    { a: 'Type', b: 'serif / italic', swatch: '#ffc381', cls: 'tok-italic' },
    { a: 'Colour', b: 'select-blue', swatch: '#3c79d1', ink: '#3c79d1' },
  ],
}
