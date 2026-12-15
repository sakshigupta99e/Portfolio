// "Social proof" content. Add, remove or reorder testimonials here. The dots follow the list.

export type Testimonial = { text: string; name: string; role: string }

export const proof = {
  heading: { plain: 'Social', italic: 'Proof' },
  items: [
    {
      text: 'She led the design process end-to-end, from workflows and user journeys to high-fidelity designs, always balancing strategic thinking with practical execution. Her ability to bring clarity to complexity and turn abstract requirements into exceptional solutions was key to making modules a reality.',
      name: 'Sumeet Kumar',
      role: 'Senior Product Manager, FIITJEE',
    },
    {
      text: "Working with Sakshi has been a genuinely smooth experience. She puts a lot of thought into her designs and is thorough when it comes to explaining flows, interactions, and edge cases, which makes implementation much easier. She's always open to discussing technical constraints and finding a middle ground without compromising the user experience.",
      name: 'Geetika Joshi',
      role: 'Head of Product, FIITJEE',
    },
    {
      text: "She is detail-oriented and thorough when it comes to explaining flows, interactions, and edge cases, which makes implementation much easier. She's always open to discussing technical constraints and finding a middle ground without compromising the user experience.",
      name: 'Tushar Sharma',
      role: 'Senior Developer, Centricity Wealthtech',
    },
    {
      text: 'Sakshi is great at understanding UX flows and quickly figuring out practical solutions.',
      name: 'Rahul Mittal',
      role: 'Senior Designer, FIITJEE',
    },
  ] as Testimonial[],
}
