import {createClient} from '@sanity/client'

const need = (k) => process.env[k] || (console.error(`${k} fehlt`), process.exit(1))
export const projectId = need('SANITY_STUDIO_PROJECT_ID')
export const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const apiHost = process.env.SANITY_STUDIO_API_HOST
export const client = (token) =>
  createClient({projectId, dataset, apiVersion: '2026-01-01', useCdn: false, token, perspective: 'published', ...(apiHost ? {apiHost, useProjectHostname: false} : {})})
export const SITE = 'http://localhost:4321'
export const STUDIO = 'http://localhost:3333'
