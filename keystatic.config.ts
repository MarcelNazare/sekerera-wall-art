import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'github',
    repo: 'MarcelNazare/sekerera-wall-art',
  },
  collections: {
    artworks: collection({
      label: 'Artworks',
      slugField: 'title',
      path: 'src/content/artworks/*',
      format: { data: 'json' },
      columns: ['title', 'medium'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        medium: fields.text({ label: 'Medium / size' }),
        image: fields.image({
          label: 'Image',
          directory: 'public/images/artworks',
          publicPath: '/images/artworks/',
          validation: { isRequired: true },
        }),
        alt: fields.text({ label: 'Alt text' }),
      },
    }),
  },
});