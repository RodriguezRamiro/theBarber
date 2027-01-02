
import {defineType, defineField} from 'sanity'

export const testimonial = defineType({
    name: 'testimonial',
    title: 'Published Testimonials',
    type: 'document',

    fields: [
        defineField({
            name: 'clientName',
            title: 'Client Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'rating',
            title: 'Client Rating',
            type: 'number',
            validation: (Rule) =>
                Rule.required().integer().min(1).max(5),
            description: 'Original rating submitted by the client.',
        }),

        defineField({
            name: 'quote',
            title: 'Client Feedback',
            type: 'text',
            rows: 4,
            description: 'The client’s original written feedback. Optional.',
        }),

        defineField({
            name: 'barberReply',
            title: 'Barber Response',
            type: 'text',
            rows: 4,
            description: 'Optional public response from the barber.',
        }),

        defineField({
            name: 'date',
            title: 'Publication Date',
            type: 'date',
            initialValue: () => new Date().toISOString().slice(0, 10),
        }),

        defineField({
            name: 'featured',
            title: 'Featured Testimonial',
            type: 'boolean',
            initialValue: false,
            description: 'Highlight this testimonial on the website.',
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
            title: 'clientName',
            subtitle: 'rating',
        },
        prepare({title, subtitle}) {
            return {
                title: title || 'Unnamed Client',
                subtitle: subtitle
                    ? `${subtitle}/5 stars`
                    : 'No rating provided',
            }
        },
    },
})
