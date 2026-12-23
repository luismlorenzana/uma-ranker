// Uma Ranker's API (RK1): its routes, its store and catalog, and the cast's source pictures served from its own store as a
// private pack (`/api/ranker/content/assets/cast/…`, hash-named files only).
import { resolve } from 'node:path'
import { DirectoryFileSource, DirectoryReleaseSource, fileSource, PrivatePackModule, type FileSource } from '@luismlorenzana/uma-server/content'
import { Module } from '@nestjs/common'
import { publishedArtMedia } from '../store/art-media'
import { blobStore, DirectoryBlobStore, type BlobStore } from '../store/blob-store'
import { CatalogService, releaseSource } from './catalog.service'
import { PUBLISHED_ART, RANKER_CATALOG, RANKER_STORE, RankerController } from './ranker.controller'
import { PORTRAIT_PACK_ALLOW, RankerPortraits } from './ranker.portraits'
import { RankerStore } from './ranker.store'
import { BASE_ART_PORTRAITS, FARM_SPRING_IMAGE, RankerPortraitCatalog } from './ranker.portrait-catalog'

/** The Ranker's own bucket in production; `content/authoring/ranker` in dev (RANKER_DIR). */
export const rankerBlobs = (): BlobStore =>
  blobStore({ bucket: process.env.CONTENT_BUCKET, prefix: 'ranker/', dir: resolve(process.cwd(), process.env.RANKER_DIR ?? '../../content/authoring/ranker') })
const blobs = rankerBlobs()
const questBlobs = process.env.RANKER_PREVIEW_QUEST_DIR && !process.env.CONTENT_BUCKET
  ? new DirectoryBlobStore(resolve(process.cwd(), process.env.RANKER_PREVIEW_QUEST_DIR))
  : blobs
const previewBlobs = process.env.RANKER_PREVIEW_ROOT && !process.env.CONTENT_BUCKET
  ? new DirectoryBlobStore(resolve(process.cwd(), process.env.RANKER_PREVIEW_ROOT))
  : blobs
const assets: FileSource = { read: async (path) => (await blobs.read(path))?.bytes ?? null }
const release = (): FileSource =>
  fileSource({ bucket: process.env.MASTER_BUCKET, dir: resolve(process.cwd(), process.env.MASTER_DIR ?? '../../../uma-platform/content/release') }, (dir) => new DirectoryReleaseSource(dir))
const portraitFiles = (prefix: 'art' | 'character-art', dir: string): FileSource =>
  publishedArtMedia(prefix, new DirectoryFileSource(resolve(process.cwd(), dir)))
/** The character art uma-platform publishes, read only: ART_BUCKET in production, uma-art-authoring's local copy in dev. */
const artDir = process.env.ART_DIR ?? '../../../uma-art-authoring/content/published/art'
const publishedArt = (): BlobStore => blobStore({ bucket: process.env.ART_BUCKET, prefix: 'art/', dir: resolve(process.cwd(), artDir) })
const master = release()
const characterArt = portraitFiles('character-art', process.env.CHARACTER_ART_DIR ?? '../../../uma-art-authoring/content/published/character-art')
/** uma-platform's neutral roster feed (soul IDs and placements), read only: it binds the boards' places to the art albums. */
const neutralRoster: FileSource = (() => {
  const store = blobStore({ bucket: process.env.ART_BUCKET, prefix: 'neutral-roster/', dir: resolve(process.cwd(), process.env.NEUTRAL_ROSTER_DIR ?? '../../../uma-platform/content/authoring/neutral-roster') })
  return { read: async (path) => (await store.read(path.slice('neutral-roster/'.length)))?.bytes ?? null }
})()
const portraitCatalog = new RankerPortraitCatalog(characterArt, { read: (path) => (path.startsWith('neutral-roster/') ? neutralRoster : assets).read(path) })
const portraits = new RankerPortraits({
  master: { read: (path) => master.read(`files/${path}`) },
  ranker: assets,
  art: portraitFiles('art', artDir),
  'character-art': characterArt,
})
const pack: FileSource = { read: (path) => {
  if (path === BASE_ART_PORTRAITS) return portraitCatalog.read()
  return path.startsWith('portraits/') ? portraits.read(path) : assets.read(path)
} }

@Module({
  imports: [PrivatePackModule.forRoot({ route: 'ranker/content', source: pack, allow: [
    /assets\/cast\/[a-z0-9-]+-(face|art|splash)\.[a-f0-9]{8}\.webp/, BASE_ART_PORTRAITS, PORTRAIT_PACK_ALLOW,
    'quest-portraits/index.json', FARM_SPRING_IMAGE, /quest-portraits\/images\/neutral\.[a-f0-9]{64}\.webp/,
  ] })],
  controllers: [RankerController],
  providers: [
    { provide: RANKER_STORE, useFactory: () => new RankerStore(blobs, undefined, questBlobs, previewBlobs) },
    { provide: PUBLISHED_ART, useFactory: publishedArt },
    { provide: RANKER_CATALOG, useFactory: () => new CatalogService(releaseSource(release()), blobs) },
  ],
})
export class RankerModule {}
