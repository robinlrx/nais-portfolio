import {defineArrayMember, defineField, defineType} from 'sanity'

export const newsType = defineType({
	name: 'news',
	title: 'Actualités',
	type: 'document',
	preview: {
		select: {
			title: 'title.en',
		},
		prepare({title}) {
			return {
				title: title || 'Untitled news',
			}
		},
	},
	fields: [
		defineField({
			title: 'Titre',
			name: 'title',
			type: 'localizedString',
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: 'slug',
			type: 'slug',
			options: {source: 'title.en'},
			validation: (rule) => rule.required(),
		}),
		defineField({
			title: 'Accroche',
			name: 'hook',
			type: 'localizedString',
		}),
		defineField({
			title: 'Date ou période',
			name: 'date',
			type: 'localizedString',
		}),
		defineField({title: 'Catégories',name: 'categories',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'string',
					options: {
						list: [
						{ title: 'Workshop', value: 'workshop' },
						{ title: 'Atelier / Creative session', value: 'session' },
						{ title: 'Identité visuelle / Visual identity', value: 'identity' },
						{ title: 'Coulisses / Behind the scenes', value: 'bts' },
						],
					},
				}),
			],
			options: {layout: 'list'},
		}),
		defineField({title: 'Image', name: 'image', type: 'image', options: {hotspot: true} }),
		defineField({
			name: 'publishedAt',
			title: 'Date de publication',
			type: 'datetime',
			initialValue: () => new Date().toISOString(),
		}),
	]
})
