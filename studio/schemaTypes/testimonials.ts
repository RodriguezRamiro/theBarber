import {defineType, defineField} from 'sanity'

export const testimonial = defineType({
    name: 'testimonial',
    title: 'Testimonials',
    type: 'document',

    fields: [
        defineField({
            name: 'clientName',
            title: 'Client Name',
            type: 'string',
            validatoin: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'quote',
            title: 'Testimonial',
            type: 'text',
            rows: 4,
            validatoin: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'date',
            title: 'Date Received',
            type: 'date',
        }),

        defineField({
            name: 'featured',
            title: 'Featured Testimonial',
            type: 'boolean',
            initialValue: false,
            description: 'Highlight this testimonila on the website.',
        }),

        defineField({
            name: 'displayOrder',
            title: 'Display Order',
            type: 'number',
            initialValue: 0,
            description: 'Lower numbers appear First.'
        }),
    ],

    preview: {
        select: {
            title: 'clientName',
            subtitle: 'quote',
        },
        prepare({title, subtitle}) {
            return {
                title: title || 'Unnamed Client',
                subtitle: subtitle
                    ? `${subtitle.slice(0, 60)}${subtitle.length > 60 ? '...' : ''}`
                    : 'No testimonial provided',
            }
            },
        },
})
