// "Social proof" content. Add, remove or reorder testimonials here. The dots follow the list.

export type Testimonial = { text: string; name: string; role: string }

export const proof = {
  eyebrow: '— From my teammates',
  heading: { plain: 'Social', italic: 'Proof' },
  items: [
    {
      text: 'She has led the design process end-to-end, from workflows and user journeys to high-fidelity designs, she balances strategic thinking with practical execution. She has ability to bring clarity to complexity and turn abstract requirements into exceptional solutions.',
      name: 'Sumeet Kumar',
      role: 'Senior Product Manager, FIITJEE',
    },
    {
      text: 'Working with Sakshi has been a smooth experience. She is thorough when it comes to explaining flows, interactions, and edge cases. She puts in the work to get the details right, and consistently looks for ways to elevate the end result.',
      name: 'Geetika Joshi',
      role: 'Head of Product, FIITJEE',
    },
    {
      text: 'Sakshi is one of the most reliable team member who is hard working and have great ownership to deliver projects. She will add tremendous value to any team she joins',
      name: 'Tushar Sharma',
      role: 'Senior Developer, Centricity Wealthtech',
    },
    {
      text: 'Sakshi is great at understanding UX flows, the requirements and quickly figuring out practical solutions with multiple design options.',
      name: 'Rahul Mittal',
      role: 'Senior Designer, FIITJEE',
    },
  ] as Testimonial[],
}
