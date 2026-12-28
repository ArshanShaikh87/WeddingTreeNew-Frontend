import { defineType, defineField } from 'sanity';

export const project = defineType({
  name: 'project',
  title: 'Portfolio Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: r => r.required() }),
    defineField({
      name: 'category', type: 'string', validation: r => r.required(),
      options: { list: ['nightlife', 'healthcare', 'corporate', 'weddings'] },
    }),
    defineField({ name: 'tag', title: 'Small label', type: 'string', description: 'Example: CORPORATE / CONFERENCES' }),
    defineField({
      name: 'image', type: 'image', options: { hotspot: true }, validation: r => r.required(),
      fields: [defineField({ name: 'alt', title: 'Image description', type: 'string' })],
    }),
    defineField({ name: 'featured', title: 'Show as featured project', type: 'boolean', initialValue: false }),
    defineField({ name: 'description', title: 'Featured description', type: 'text', rows: 3, hidden: ({ document }) => !document?.featured }),
    defineField({ name: 'order', title: 'Display order (1 shows first)', type: 'number' }),
  ],
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } },
});