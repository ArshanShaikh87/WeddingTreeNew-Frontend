import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'the-wedding-tree',

projectId: process.env.SANITY_STUDIO_PROJECT_ID,
dataset: process.env.SANITY_STUDIO_DATASET,

  plugins: [structureTool({
  structure: S => S.list().title('Content').items([
    S.listItem().title('Website Content').child(S.document().schemaType('siteContent').documentId('siteContent')),
    S.documentTypeListItem('project').title('Portfolio Projects'),
  ]),
}), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
