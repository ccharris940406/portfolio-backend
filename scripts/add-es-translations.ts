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

const key = () => `es-${Math.random().toString(36).slice(2, 10)}`

function stringValue(value: string) {
  return {_key: key(), _type: 'internationalizedArrayStringValue', language: 'es', value}
}

function textValue(value: string) {
  return {_key: key(), _type: 'internationalizedArrayTextValue', language: 'es', value}
}

const profileEs = {
  _id: '6b17deea-dda0-4fce-8b8a-ab9d4f9e0038',
  title: stringValue('Carlos César Harris Castillo'),
  about: textValue(
    "Soy desarrollador full stack radicado en Mérida, México, con experiencia en React, TypeScript, React Native y Odoo. Últimamente me he enfocado en construir sistemas potenciados por IA con LangChain y LangGraph, sumado a mi experiencia previa desarrollando aplicaciones web/móviles responsivas, sistemas empresariales y software médico. Siempre aprendiendo, siempre construyendo.\n",
  ),
}

const projectsEs: Record<string, string> = {
  '4b203ebd-e4ba-43e5-b3b0-f8013fef9dc3':
    'Un asistente potenciado por IA diseñado para interactuar de forma conversacional y brindar información sobre mi perfil profesional, habilidades técnicas y experiencia en proyectos.',
  '5983c776-0082-4c5c-861d-2b2de3f1ec91':
    'Un portafolio personal elegante y de alto rendimiento construido con Astro, diseñado para mostrar mi trabajo como desarrollador frontend. El proyecto utiliza Tailwind CSS para un diseño de interfaz rápido y responsivo, y TypeScript para seguridad de tipos y desarrollo escalable. Incluye tarjetas de proyecto animadas, soporte para modo oscuro y un diseño limpio y accesible. El contenido se gestiona dinámicamente a través de Sanity CMS, permitiendo actualizaciones fáciles sin cambios de código. Optimizado para SEO y velocidad, el portafolio destaca mi experiencia en tecnologías web modernas tanto en plataformas web como móviles.',
  'b3643dbf-fbf1-42c4-9533-f5e077402e43':
    'Aplicación de escritorio en C++/Qt5 para componer, versionar y transmitir Reportes Estructurados DICOM (SR) en flujos de trabajo clínicos de radiología. Integra búsqueda y recuperación de estudios directamente desde un PACS a través del protocolo de red DICOM (C-FIND/C-GET), generación de reportes SR reales con DCMTK, y transmisión vía C-STORE con AE Titles configurables. Construí un ciclo de vida completo de versionado de reportes (reutilizando el UID para ediciones vs. creando nuevos reportes, historial de reportes por estudio) y un selector visual para elegir cortes/imágenes de un estudio. Para validar el flujo de extremo a extremo, levanté un PACS de prueba real (dcm4chee-arc-light) con Docker Compose, lo poblé con datasets DICOM sintéticos, y diagnostiqué fallas de interoperabilidad DICOM simuladas en producción (conflictos de identidad de paciente por hashing del Issuer-of-PatientID, rechazos de C-STORE, problemas de codificación UTF-8 en documentos SR). También porté el proyecto desde su toolchain original (Linux/GCC) a macOS/Clang, resolviendo incompatibilidades de ABI y problemas de configuración de CMake con DCMTK/Qt5 vía Homebrew.',
  'cef7135e-14b9-4cde-8c00-4c8ea21af48d':
    'Pokedeck es una aplicación nativa de iOS para explorar y descubrir Pokémon, construida con SwiftUI y potenciada por PokéAPI',
  'db686143-aa80-48b1-b01b-7405fc8fba1f':
    'TestFlightApp te permite explorar el cielo a tu alrededor en tiempo real. Usando tu ubicación, la app muestra todas las aeronaves volando dentro de un radio personalizable en un mapa interactivo. Mantente informado sobre vuelos cercanos, sigue sus trayectorias y descubre detalles como la matrícula de la aeronave y la bandera del país. Ya seas un entusiasta de la aviación o simplemente sientas curiosidad por lo que vuela sobre ti, Flight Tracker Nearby acerca el mundo de la aviación a ti.',
}

const skillCategoriesEs: Record<string, {name: string; desc: string}> = {
  '1dfb74c2-1e72-458a-adf1-128593981de7': {
    name: 'CMS',
    desc: 'Sistemas de gestión de contenido usados para administrar contenido de sitios web o apps (p. ej., Sanity, Strapi, WordPress).\n',
  },
  '26673286-1667-4f44-a2e6-3c6f6b5b7c4a': {
    name: 'Lenguaje de Programación',
    desc: 'Lenguajes de programación de propósito general usados en distintas plataformas y contextos (p. ej., C++, Python, Java).\n',
  },
  '32f9992b-edad-4e42-9ccd-dd6cddc62bae': {
    name: 'Herramientas de Compilación',
    desc: 'Configuré y mantuve el sistema de compilación multiplataforma CMake del proyecto — integrando `find_package` para Qt5 y DCMTK, resolviendo conflictos de targets importados (`DCMTK::DCMTK`), y portando la configuración original de Linux/GCC a macOS con Homebrew, incluyendo el manejo de rutas de paquetes keg-only vía `CMAKE_PREFIX_PATH`.',
  },
  '3771f37e-4cbf-4368-8dda-fb0cb11f6719': {
    name: 'Framework de UI',
    desc: 'Librerías o frameworks enfocados en construir interfaces de usuario, ya sea para web o escritorio (p. ej., Qt, Material UI, Chakra UI).\n',
  },
  '3883abc2-86c0-4528-92b7-65002d3371cb': {
    name: 'Frontend y Móvil',
    desc: 'Tecnologías usadas para construir interfaces de usuario para sitios web y apps web (p. ej., HTML, CSS, JavaScript, React, Vue).\n',
  },
  '4715c1ab-be41-49fc-a63b-d87cbe4b7fe3': {
    name: 'DevOps',
    desc: 'Herramientas y prácticas para automatizar despliegues, CI/CD, gestión de infraestructura (p. ej., Docker, GitHub Actions, Kubernetes).\n',
  },
  '4f4cf807-d8f1-4fcc-a06f-c327c53c2835': {
    name: 'Base de Datos',
    desc: 'Tecnologías para gestionar almacenamiento de datos (relacional o NoSQL) (p. ej., PostgreSQL, MongoDB, SQLite).\n',
  },
  '5f86674e-ecad-4787-8f42-eb71ccebf544': {
    name: 'IA / Orquestación',
    desc: 'Frameworks y herramientas para orquestar agentes de IA, flujos de trabajo y pipelines de LLM multi-paso.',
  },
  '7e00abc7-af7c-48f0-9404-2bf55d8dcfbf': {
    name: 'Framework de IA',
    desc: 'Framework para construir aplicaciones potenciadas por LLM con chains, agentes y pipelines de RAG.',
  },
  '83271cc8-bda8-4e5e-8fb1-ffb1053f40e6': {
    name: 'Sistemas y Devops',
    desc: 'Sistemas y Devops',
  },
  '9f0c58ba-d77b-4925-a7e0-df8699fe8508': {
    name: 'Escritorio',
    desc: 'Herramientas y frameworks para construir aplicaciones de escritorio (p. ej., Qt, Electron, WPF).\n',
  },
  'a41a36e4-b68e-456e-89f8-3eee6dc922c0': {
    name: 'Backend',
    desc: 'Tecnologías del lado del servidor que manejan lógica, bases de datos, APIs e infraestructura (p. ej., Node.js, Django, Express).\n',
  },
  'b829ff0d-b6e2-4634-85d8-8791f26da22a': {
    name: 'Pruebas',
    desc: 'Herramientas y frameworks para escribir y ejecutar pruebas automatizadas (p. ej., Jest, Vitest, Cypress).\n',
  },
  'c14bd85f-7ad8-4cef-a151-224210fbe1a9': {
    name: 'Backend e IA',
    desc: 'Backend e IA',
  },
  'd6531d63-e613-4d75-b27b-a55b282c8e3d': {
    name: 'Móvil',
    desc: 'Frameworks y tecnologías usadas en desarrollo de aplicaciones móviles (p. ej., React Native, Flutter, Swift, Kotlin).\n',
  },
}
// Draft mirrors the published "Testing" skillCategory doc.
skillCategoriesEs['drafts.b829ff0d-b6e2-4634-85d8-8791f26da22a'] =
  skillCategoriesEs['b829ff0d-b6e2-4634-85d8-8791f26da22a']

const DRY_RUN = process.argv.includes('--dry-run')

async function run() {
  const tx = client.transaction()

  tx.patch(profileEs._id, (p) => p.append('title', [profileEs.title]).append('about', [profileEs.about]))

  for (const [id, desc] of Object.entries(projectsEs)) {
    tx.patch(id, (p) => p.append('description', [textValue(desc)]))
  }

  for (const [id, {name, desc}] of Object.entries(skillCategoriesEs)) {
    tx.patch(id, (p) => p.append('name', [stringValue(name)]).append('description', [textValue(desc)]))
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
