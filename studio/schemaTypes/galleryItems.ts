import {defineType, defineField} from 'sanity'

export const galleryItems = defineType({
    name: 'galleryItems',
    title: 'Gallery',
    type: 'document',

    fields: [
        defineField({
            name: 'title',
            title: 'Cute / Style Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'image',
            title: 'Gallery Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            validation: (Rule) => Rule.required()
        }),

        defineField({
            name: 'date',
            title: 'Date',
            type: 'date',
            description: 'Date the haircut was completed or photographed.',
        }),

        defineField({
            name: 'notes',
            title: 'Barber Notes',
            type: 'text',
            rows: 3,
            description: 'Optional short description or commentary.',
        }),

        defineField({
            name: 'altText',
            title: 'Image Alt Text',
            type: 'string',
            description: 'Describe the photograph for accessibility.',
        }),

        defineField({
            name: 'displayOrder',
            title: 'Display Order',
            type: 'number',
            initialValue: 0,
            description: 'Lower numbers appear first.',
        }),
    ],

    preview: {
        select: {
            title: 'title',
            media: 'image',
            subtitle: 'date',
        },

        prepare({title, media, subtitle}) {
            return {
                title: title || 'Untitled Gallery Item',
                subtitle: subtitle || 'No date specified',
                media,
            }
        },
    },
})