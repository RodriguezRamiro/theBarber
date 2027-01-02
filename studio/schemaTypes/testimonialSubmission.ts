import { defineType, defineField} from 'sanity';

export const testimonialSubmission = defineType({
    name: 'testimonialSubmission',
    title: 'Client Submission',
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
        validation: (Rule) => Rule.required().integer().min(1).max(5),
    }),

    defineField({
        name: 'quote',
        title: 'Client Feedback',
        type: 'text',
        rows: 4,
        description: 'Optional written feedback.',
    }),

    defineField({
        name: 'email',
        title: 'Email Adress',
        type: 'string',
        validation: (Rule) => Rule.email(),
        description: 'Optional. Used for follow up.',
    }),

    defineField({
        name: 'phone',
        title: 'Phone Number',
        type: 'string',
        description: 'Optional. Used for Follow up.',
    }),

    defineField({
        name: 'submittedAt',
        title: 'Submission Date',
        type: 'datetime',
        readOnly: true,
    }),
],

preview: {
    select: {
        titel: 'clientName',
        rating: 'rating',
        submittedAt: 'submittedAt',
    },

    prepare({title, rating, submittedAt}) {
        return {
            title: title || 'Anonymous Client',
            subtitle: `${rating || 'No'} / 5 stars · ${
                submittedAt
                    ? new Date(submittedAt).toLocaleDateString()
                    : 'Date unavailable'
                }`,
            }
        },
    },
})