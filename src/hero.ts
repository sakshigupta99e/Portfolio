// Hero content. Edit this file to update the hero; no component changes needed.

export const hero = {
  name: 'Sakshi',
  status: 'Open to Design Roles',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Resume', href: '/resume.pdf' },
  ],
  tag: { a: 'Interface', b: 'surface' },
  greeting: 'Hey, I’m',
  headline: { line1: 'Designing', line2: 'experiences for', boxed: 'Humans', line3: 'that feel', highlight: 'obvious' },
  sub: 'Over 3.5 yrs of designing, I combine craft, systems thinking & AI to make the experience smooth',
  ctaPrimary: { label: 'Go straight to work', href: '#work' },
  ctaSecondary: { label: 'Download resume', href: '/resume.pdf' },
  photo: '', // put your photo in public/ and set e.g. '/photo.jpg'
  video: '', // set to the 60-second video file once it exists, e.g. '/hello.mp4'
  videoCaption: 'A 60 second hello',
  // The tag cycles through these design tokens every 3 seconds and restyles your name.
  tokens: [
    { a: 'Interface', b: 'surface', swatch: '#ffffff', cls: '' },
    { a: 'Colour', b: 'plum-600', swatch: '#8f4e60', cls: 'tok-plum' },
    { a: 'Type', b: 'serif / italic', swatch: '#fbf289', cls: 'tok-italic' },
    { a: 'Colour', b: 'select-blue', swatch: '#3c79d1', cls: 'tok-blue' },
  ],
}
