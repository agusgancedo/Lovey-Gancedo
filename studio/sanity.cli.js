import { defineCliConfig } from 'sanity/cli'
import { projectId, dataset } from './env.js'

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: 'lovey-gancedo',
  deployment: { appId: 's5tv76fczd6i268orw51pmy2', autoUpdates: true },
})
