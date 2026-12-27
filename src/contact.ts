// Contact card content. Edit this file to update the rows; no component changes needed.

export type ContactRow = { label: string; value: string; href: string; primary?: boolean }

export const contact = {
  eyebrow: '— Contact',
  heading: { plain: 'Let’s talk', italic: 'design.' },
  copy: 'Hiring for a design role or shaping a product? I’d love to hear what you’re working on.',
  rows: [
    { label: 'Email', value: 'isakshigupta9@gmail.com', href: 'mailto:isakshigupta9@gmail.com', primary: true },
    { label: 'LinkedIn', value: 'linkedin.com/in/sakshi-gupta-378ab3155', href: 'https://www.linkedin.com/in/sakshi-gupta-378ab3155/' },
    { label: 'X / Twitter', value: '@sakshigupt37308', href: 'https://x.com/sakshigupt37308' },
    { label: 'Phone', value: '+91 89603 68588', href: 'tel:+918960368588' },
  ] as ContactRow[],
  signature: 'Sakshi Gupta',
  credit: 'Designed by hand, built with Claude.',
}
