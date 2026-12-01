// Copies the photos in public/images/products into the R2 bucket of wrangler.jsonc: pnpm photos:upload [--remote]
// Local by default (the emulated bucket used by `pnpm dev`); --remote writes to the real bucket and needs `wrangler login`.
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'

const remote = process.argv.includes('--remote')
const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8').replace(/^\s*\/\/.*$/gm, ''))
const bucket = config.r2_buckets.find(item => item.binding === 'MEDIA_BUCKET').bucket_name
const directory = 'public/images/products'
const types = { webp: 'image/webp', jpg: 'image/jpeg' }

const files = readdirSync(directory).filter(name => /^[0-9a-f]{64}(-480)?\.(webp|jpg)$/.test(name))
for (const name of files) {
  execFileSync('pnpm', ['exec', 'wrangler', 'r2', 'object', 'put', `${bucket}/products/${name}`, '--file', `${directory}/${name}`, '--content-type', types[name.split('.').pop()], remote ? '--remote' : '--local'], { stdio: 'ignore' })
}
console.log(`${files.length} photos copied to ${remote ? 'the remote' : 'the local'} bucket ${bucket}`)
