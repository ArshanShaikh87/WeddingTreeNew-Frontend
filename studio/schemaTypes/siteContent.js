import { defineType, defineField } from 'sanity';

const images = {
  homeHero: 'Home: hero image', portfolioHero: 'Portfolio: hero image',
  servicesHero: 'Services: hero image', aboutHero: 'About: hero image', aboutStory: 'About: story image',
  nightlife: 'Nightlife image', healthcare: 'Healthcare image', corporate: 'Corporate image', weddings: 'Weddings image',
  founder: 'Founder photo',
};

export const siteContent = defineType({
  name: 'siteContent', title: 'Website Content', type: 'document',
  fields: [
    ...Object.entries(images).map(([name, title]) => defineField({ name, title, type: 'image', options: { hotspot: true } })),
    defineField({ name: 'founderName', title: 'Founder name', type: 'string' }),
    defineField({ name: 'founderBio', title: 'Founder bio (paragraphs ke beech khali line)', type: 'text', rows: 8 }),
    defineField({ name: 'founderQuote', title: 'Founder quote', type: 'text', rows: 2 }),
    defineField({ name: 'email', title: 'Contact email', type: 'string', validation: r => r.email() }),
  ],
  preview: { prepare: () => ({ title: 'Website Content' }) },
});