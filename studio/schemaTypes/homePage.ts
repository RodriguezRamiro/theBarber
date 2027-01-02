import {defineType, defineField} from 'sanity'

export const homePage = defineType({

    home: 'homePage',
    title: 'Homepage',
    type: 'document',

    fields: [
        // Hero  Section

        defineField({
            name: 'hero',
            title: 'Hero Section',
            type: 'object',
            fields: [
                defineField({
                    name: 'eyebrow',
                    title: 'Eyebrow Text',
                    type: 'string',
                }),
                defineField({
                    name: 'heading',
                    title: 'Main Heading',
                    type: 'string',
                    validation: (Rule) => Rule.required(),
                }),

                defineField({
                    name: 'description',
                    title: 'Description',
                    type: 'text',
                    rows: 3,
                }),

                defineField({
                    name: 'image',
                    title: 'Hero Image',
                    type: 'image',
                    options: {
                        hotspot: true,
                    },
                }),

                defineField({
                    name: 'image',
                    title: 'Hero Image',
                    type: 'image',
                    options: {
                        hotspot: true,
                    },

                }),

                defineField({
                    name: 'bookingLAbel',
                    title: 'Booking Button Label',
                    type: 'string',
                }),
            ],
        }),

        // About Section
        defineField ({
            name: 'about',
            title: 'About Section',
            type: 'object',
            fields: [
                defineField({
                    name: 'eyebrow',
                    title: 'Eyebrow Text',
                    type: 'string',
                }),
                defineField({
                    name: 'heading',
                    title: 'Heading',
                    type: 'string',
                }),
                defineField({
                    name: 'description',
                    title: 'Description',
                    type: 'text',
                    rows: 5,
                }),
                defineField({
                    name: 'image',
                    title: 'About image',
                    type: 'image',
                    options: {
                        hotspot: true,
                    },
                }),
                defineField({
                    name: 'bookingLAbel',
                    title: 'Booking Button LAbel',
                    type: 'string',
                }),
            ],
        }),

        // Services Section Introduction
        defineField({
            name: 'servicesSection',
            title: 'Serices Section',
            type: 'object',
            field: [
                defineField({
                    name: 'eyebrow',
                    title: 'Eyebrow',
                    type: 'string',
                }),
                defineField({
                    name: 'heading',
                    title: 'Heading',
                    type: 'string',
                }),
                defineField({
                    name: 'description',
                    title: 'Description',
                    type: 'text',
                    rows: 3,
                }),
            ],
        }),

        // Gallery Section Introduction
        defineField({
            name: 'gallerySection',
            title: 'Gallery Section ',
            type: 'object',
            fields: [
                defineField({
                    name: 'eyebrow',
                    title: 'Eyebrow Text',
                    type: 'string',
                }),
                defineField({
                    name: 'heading',
                    title: 'Heading',
                    type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3,
        }),
    ],
}),

// Testimonial Section Introduction
defineField({
    name: 'testimonialsSection',
    title: 'Testimonial Section',
    type: ' object',
    fields: [
        defineField({
            name: 'eyebrow',
            title: 'Eyebrow Text',
            type: 'string',
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string'
        }),
    ],
}),

// Contact Section
defineField({
    name: 'contactSection',
    title: 'Contact Section',
    type: 'object',
    fields: [
        defineField({
            name: 'eyebrow',
            title: 'Eyebrow Text',
            type: 'string',
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3,
        }),
    ],
}),
],

preview: {
    prepare() {
        return {
            title: 'Homapage',
            subtitle: 'Homapage content and sections',
        }
    },
},
})