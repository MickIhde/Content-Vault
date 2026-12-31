import {defineConfig, defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'
import {deDELocale} from '@sanity/locale-de-de'

const training = defineType({
  name: 'training',
  title: 'Trainingszeiten',
  type: 'document',
  fields: [
    defineField({name: 'team', title: 'Gruppe', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'tag', title: 'Tag', type: 'string'}),
    defineField({name: 'zeit', title: 'Uhrzeit', type: 'string'}),
    defineField({name: 'ort', title: 'Ort', type: 'string'}),
    defineField({name: 'reihenfolge', title: 'Reihenfolge', type: 'number', hidden: true}),
  ],
  orderings: [{name: 'plan', title: 'Plan', by: [{field: 'reihenfolge', direction: 'asc'}]}],
  preview: {
    select: {title: 'team', tag: 'tag', zeit: 'zeit'},
    prepare: ({title, tag, zeit}) => ({title, subtitle: `${tag} ${zeit}`}),
  },
})

const apiHost = process.env.SANITY_STUDIO_API_HOST // nur fuer den lokalen Test

export default defineConfig({
  name: 'default',
  title: 'TSV Musterdorf',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  ...(apiHost ? {apiHost} : {}),
  auth: {loginMethod: 'token'},
  plugins: [structureTool({title: 'Inhalte'}), deDELocale()],
  schema: {types: [training]},
  releases: {enabled: false},
  scheduledPublishing: {enabled: false},
  scheduledDrafts: {enabled: false},
  tasks: {enabled: false},
  announcements: {enabled: false},
})
