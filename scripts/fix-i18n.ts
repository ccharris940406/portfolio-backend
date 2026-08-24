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

const key = (lang: string) => `${lang}-${Math.random().toString(36).slice(2, 10)}`

function pair(type: 'internationalizedArrayStringValue' | 'internationalizedArrayTextValue', en: string, es: string) {
  return [
    {_key: key('en'), _type: type, language: 'en', value: en},
    {_key: key('es'), _type: type, language: 'es', value: es},
  ]
}

const profileId = '6b17deea-dda0-4fce-8b8a-ab9d4f9e0038'
const profileAboutEn =
  "I'm a full stack developer based in Mérida, Mexico, with experience across React, TypeScript, React Native, and Odoo. Lately I've been focused on building AI-powered systems with LangChain and LangGraph, on top of my background building responsive web/mobile apps, enterprise systems, and medical software. Always learning, always building.\n"
const profileAboutEs =
  "Soy desarrollador full stack radicado en Mérida, México, con experiencia en React, TypeScript, React Native y Odoo. Últimamente me he enfocado en construir sistemas potenciados por IA con LangChain y LangGraph, sumado a mi experiencia previa desarrollando aplicaciones web/móviles responsivas, sistemas empresariales y software médico. Siempre aprendiendo, siempre construyendo.\n"
const profileNameBoth = 'Carlos César Harris Castillo'

const skillCategoryNames: Record<string, {en: string; es: string}> = {
  '1dfb74c2-1e72-458a-adf1-128593981de7': {en: 'CMS', es: 'CMS'},
  '26673286-1667-4f44-a2e6-3c6f6b5b7c4a': {en: 'Programming Language', es: 'Lenguaje de Programación'},
  '32f9992b-edad-4e42-9ccd-dd6cddc62bae': {en: 'Build Tools', es: 'Herramientas de Compilación'},
  '3771f37e-4cbf-4368-8dda-fb0cb11f6719': {en: 'UI Framework', es: 'Framework de UI'},
  '3883abc2-86c0-4528-92b7-65002d3371cb': {en: 'Frontend & Mobile', es: 'Frontend y Móvil'},
  '4715c1ab-be41-49fc-a63b-d87cbe4b7fe3': {en: 'DevOps', es: 'DevOps'},
  '4f4cf807-d8f1-4fcc-a06f-c327c53c2835': {en: 'Database', es: 'Base de Datos'},
  '5f86674e-ecad-4787-8f42-eb71ccebf544': {en: 'AI / Orchestration', es: 'IA / Orquestación'},
  '7e00abc7-af7c-48f0-9404-2bf55d8dcfbf': {en: 'AI Framework', es: 'Framework de IA'},
  '83271cc8-bda8-4e5e-8fb1-ffb1053f40e6': {en: 'Systems & Devops', es: 'Sistemas y Devops'},
  '9f0c58ba-d77b-4925-a7e0-df8699fe8508': {en: 'Desktop', es: 'Escritorio'},
  'a41a36e4-b68e-456e-89f8-3eee6dc922c0': {en: 'Backend', es: 'Backend'},
  'b829ff0d-b6e2-4634-85d8-8791f26da22a': {en: 'Testing', es: 'Pruebas'},
  'c14bd85f-7ad8-4cef-a151-224210fbe1a9': {en: 'Backend & IA', es: 'Backend e IA'},
  'd6531d63-e613-4d75-b27b-a55b282c8e3d': {en: 'Mobile', es: 'Móvil'},
}
skillCategoryNames['drafts.b829ff0d-b6e2-4634-85d8-8791f26da22a'] =
  skillCategoryNames['b829ff0d-b6e2-4634-85d8-8791f26da22a']

const DRY_RUN = process.argv.includes('--dry-run')

async function run() {
  const tx = client.transaction()

  tx.patch(profileId, {
    set: {
      about: pair('internationalizedArrayTextValue', profileAboutEn, profileAboutEs),
      title: pair('internationalizedArrayStringValue', profileNameBoth, profileNameBoth),
    },
  })

  for (const [id, {en, es}] of Object.entries(skillCategoryNames)) {
    tx.patch(id, {set: {name: pair('internationalizedArrayStringValue', en, es)}})
  }

  if (DRY_RUN) {
    console.log(JSON.stringify(tx.toJSON(), null, 2))
    return
  }

  const result = await tx.commit()
  console.log(`Committed ${result.results.length} document patches.`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
