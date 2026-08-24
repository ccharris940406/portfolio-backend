import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'skillCategory',
  title: 'Skill Category',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'internationalizedArrayString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'internationalizedArrayText',
    }),
  ],
  preview: {
    select: {name: 'name'},
    prepare({name}) {
      const value = Array.isArray(name) ? name.find((entry) => entry?.value)?.value : undefined
      return {title: value || 'Untitled'}
    },
  },
})
