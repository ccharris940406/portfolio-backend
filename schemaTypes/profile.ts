import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title / Tagline',
      description: 'Ej. "Full Stack Developer" — se traduce por idioma.',
      type: 'internationalizedArrayString',
    }),
    defineField({
      name: 'about',
      title: 'About',
      type: 'internationalizedArrayText',
    }),
    defineField({
      name: 'cvLink',
      title: 'CV Link',
      type: 'url',
    }),
    defineField({
      name: 'profileImageLightMode',
      title: 'Profile Image (Light Mode)',
      type: 'image',
    }),
    defineField({
      name: 'profileImageDarkMode',
      title: 'Profile Image (Dark Mode)',
      type: 'image',
    }),
  ],
  preview: {
    select: {title: 'name'},
  },
})
