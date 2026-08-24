import {createClient} from '@sanity/client'

const token = process.env.SANITY_AUTH_TOKEN
if (!token) throw new Error('SANITY_AUTH_TOKEN env var is required')

const client = createClient({
  projectId: 'udomg807',
  dataset: 'production',
  apiVersion: '2023-01-01',
  token,
  useCdn: false,
})

const DRY_RUN = process.argv.includes('--dry-run')

// v3.2.2 of sanity-plugin-internationalized-array uses `_key` as the language id
// itself (no separate `language` field). Rewrite every already-migrated value.
function fixArray(items: any[] | undefined) {
  if (!Array.isArray(items)) return undefined
  return items.map(({language, _key, ...rest}) => ({
    ...rest,
    _key: language || _key,
  }))
}

async function run() {
  const docs = await client.fetch<any[]>(
    `*[_type in ["profile", "project", "skillCategory"]]`,
  )

  const tx = client.transaction()
  let count = 0

  for (const doc of docs) {
    const patch: Record<string, unknown> = {}

    for (const field of ['about', 'title', 'description', 'name']) {
      const fixed = fixArray(doc[field])
      if (fixed) patch[field] = fixed
    }

    if (Object.keys(patch).length > 0) {
      count++
      console.log(`${DRY_RUN ? '[dry-run] ' : ''}${doc._id}: fixing keys on ${Object.keys(patch).join(', ')}`)
      tx.patch(doc._id, {set: patch})
    }
  }

  if (DRY_RUN) {
    console.log(JSON.stringify(tx.toJSON(), null, 2))
    return
  }

  const result = await tx.commit()
  console.log(`Committed ${result.results.length} document patches (${count} intended).`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
