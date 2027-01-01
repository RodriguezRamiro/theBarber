import {defineType, defineField, defineArrayMember} from 'sanity'

export const siteSettings = defineType({
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',

    fields: [
        defineField({
            name: 'bussinessName',
            title: 'Business Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'logo',
            title: 'Bussiness Logo',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),

        defineField({
            name: 'siteDescription',
            title: 'Bussiness Description',
            type: 'text',
            rows: 3,
            description: 'A short description used across the websites.',
        }),

        defineField({
            name: 'phone',
            title: 'Phone Number',
            type: 'string',
        }),

        defineField({
            name: 'email',
            title: 'Business Email',
            type: 'string',
        }),

        defineField({
            name: 'adress',
            title: 'Business Address',
            type: 'string',
        }),

        defineField({
            name: 'bookingUrl',
            title: 'Booking URL',
            type: 'url',
            description: `The barber's Booksy booking page.`
        }),

        defineField({
            name: 'socialLinks',
            title: 'Social Media Links',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'platform',
                            title: 'Platform',
                            type: 'string',
                            options: {
                                list: [
                                    {title: 'Instagram', value: 'instagram'},
                                    {title: 'FAcebook', value: 'facebook'},
                                    {title: 'TikTok', value: 'tiktok'},
                                    {title: 'Youtube', value: 'youtube'},
                                    {title: 'Other', value: 'other'},
                                ],
                            },
                            validation: (Rule) => Rule.required()
                        }),

                        defineField({
                            name: 'url',
                            title: 'Profile URL',
                            type: 'url',
                            validation: (Rule) => Rule.required(),
                        }),
                    ],
                    preview: {
                        select: {
                            title: 'platform',
                            subtitle: 'url',
                        },
                    }
                })
            ]
        })
    ],

    preview: {
        select: {
            title: 'bussinessName',
            media: 'logo',
        },
        prepare({title, media}) {
            return{
                title: title || 'Site settings',
                subtitle: 'Business Information',
                media,
            }
        },
    },
})