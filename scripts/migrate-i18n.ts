import {createClient} from '@sanity/client'

const token = process.env.SANITY_AUTH_TOKEN
if (!token) {
  throw new Error('SANITY_AUTH_TOKEN env var is required')
}

const client = createClient({
  projectId: 'udomg807',
  dataset: 'production',
  apiVersion: '2023-01-01',
  token,
  useCdn: false,
})
const DRY_RUN = process.argv.includes('--dry-run')

function toLocalizedField(existingValue: string | undefined, type: 'internationalizedArrayStringValue' | 'internationalizedArrayTextValue') {
  if (!existingValue) return undefined
  return [
    {
      _key: `en-${Math.random().toString(36).slice(2, 10)}`,
      _type: type,
      language: 'en',
      value: existingValue,
    },
  ]
}

function plainTextFromPortableText(blocks: any): string | undefined {
  if (!Array.isArray(blocks)) return undefined
  return blocks
    .filter((block) => block._type === 'block')
    .map((block) => (block.children || []).map((child: any) => child.text).join(''))
    .join('\n')
    .trim()
}

async function migrateProfiles() {
  const docs = await client.fetch<any[]>(`*[_type == "profile"]`)
  for (const doc of docs) {
    const patch: Record<string, unknown> = {}

    if (typeof doc.about === 'string') {
      patch.about = toLocalizedField(doc.about, 'internationalizedArrayTextValue')
    }

    if (Array.isArray(doc.title)) {
      const plain = plainTextFromPortableText(doc.title)
      if (plain) patch.title = toLocalizedField(plain, 'internationalizedArrayStringValue')
    } else if (typeof doc.title === 'string') {
      patch.title = toLocalizedField(doc.title, 'internationalizedArrayStringValue')
    }

    if (Object.keys(patch).length > 0) {
      console.log(`${DRY_RUN ? '[dry-run] ' : ''}profile ${doc._id}: setting ${Object.keys(patch).join(', ')}`, JSON.stringify(patch, null, 2))
      if (!DRY_RUN) await client.patch(doc._id).set(patch).commit()
    }
  }
}

async function migrateProjects() {
  const docs = await client.fetch<any[]>(`*[_type == "project"]`)
  for (const doc of docs) {
    if (typeof doc.description !== 'string') continue
    const patch = {description: toLocalizedField(doc.description, 'internationalizedArrayTextValue')}
    console.log(`${DRY_RUN ? '[dry-run] ' : ''}project ${doc._id} (${doc.title}): setting description`)
    if (!DRY_RUN) await client.patch(doc._id).set(patch).commit()
  }
}

async function migrateSkillCategories() {
  const docs = await client.fetch<any[]>(`*[_type == "skillCategory"]`)
  for (const doc of docs) {
    const patch: Record<string, unknown> = {}

    if (typeof doc.name === 'string') {
      patch.name = toLocalizedField(doc.name, 'internationalizedArrayStringValue')
    }
    if (typeof doc.description === 'string') {
      patch.description = toLocalizedField(doc.description, 'internationalizedArrayTextValue')
    }

    if (Object.keys(patch).length > 0) {
      console.log(`${DRY_RUN ? '[dry-run] ' : ''}skillCategory ${doc._id} (${doc.name}): setting ${Object.keys(patch).join(', ')}`)
      if (!DRY_RUN) await client.patch(doc._id).set(patch).commit()
    }
  }
}

async function run() {
  await migrateProfiles()
  await migrateProjects()
  await migrateSkillCategories()
  console.log('Migration complete.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
