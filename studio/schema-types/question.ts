import { defineField, defineType } from 'sanity';

export const questionType = defineType({
  name: 'question',
  title: 'Question',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      description: 'The front of the card. At most 80 characters.',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      description: 'The back of the card. At most 200 characters.',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'number',
      description: 'The page shows the questions in this order, from 1.',
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [
    {
      name: 'position',
      title: 'Position',
      by: [{ field: 'position', direction: 'asc' }],
    },
  ],
  preview: { select: { title: 'question', subtitle: 'answer' } },
});
