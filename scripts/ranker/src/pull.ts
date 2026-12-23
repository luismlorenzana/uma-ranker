// `pnpm ranker:pull`: mirrors the Ranker's bucket into the ignored local copy (the dev API and the scripts read it).
// uma-platform serves the neutral roster feed; nothing outside this repo reads this mirror.
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { gcloud, mirror, REMOTE } from './lib.js'

mkdirSync(mirror, { recursive: true })
gcloud(['rsync', REMOTE, mirror, '--recursive'])
const generation = gcloud(['objects', 'describe', `${REMOTE}/profiles.json`, '--format=value(generation)']).trim()
writeFileSync(resolve(mirror, '.profiles-generation'), `${generation}\n`)
console.log(`Mirrored the Ranker into ${mirror} (profiles generation ${generation}).`)
