import {defineType, defineFields} from 'sanity'

export const testimonial = defineType({
    name: 'testimonial',
    title: 'Testimonials',
    type: 'document',

    fields: [
        defineFields({
            name: 'clientName',
            title: 'Client Name',
            type: 'string',
            validatoin: (Rule) => Rule.required(),
        }),

        defineFields({
            name: 'quote',
            title: 'Testimonial',
            type: 'text',
            rows: 4,
            validatoin: (Rule) => Rule.required(),
        }),

        defineFields({
            name: 'date',
            title: 'Date Received',
            type: 'date',
        }),

        defineFields({
            name: 'Featured Testimonial',
            type: 'boolean',
            initialValue: false,
            description: 'Highlight this testimonila on the website.',
        }),

        defineFields({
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
