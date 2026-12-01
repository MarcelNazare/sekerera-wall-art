import { config, fields, collection } from '@keystatic/core';

const isDev = import.meta.env.DEV;

export default config({
  storage: isDev
    ? { kind: 'local' }
    : {
        kind: 'github',
        repo: 'MarcelNazare/sekerera-wall-art',
      },
  collections: {
    artworks: collection({
      label: 'Artworks',
      slugField: 'title',
      path: 'src/content/artworks/*',
      format: { data: 'json' },
      columns: ['title', 'size', 'price'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        medium: fields.text({
          label: 'Medium',
          description: 'The print type and material',
        }),
        size: fields.text({
          label: 'Size',
          description: 'e.g., 50 × 70 cm (say if framed)',
        }),
        price: fields.text({
          label: 'Price',
          description: 'e.g., ZMW 2,500 or $180',
        }),
        inspiration: fields.text({
          label: 'Inspiration behind the work',
          multiline: true,
        }),
        image: fields.image({
          label: 'Cover image',
          directory: 'public/images/artworks',
          publicPath: '/images/artworks/',
          validation: { isRequired: true },
        }),
        alt: fields.text({ label: 'Cover image description (alt text)' }),
        gallery: fields.array(
          fields.object({
            image: fields.image({
              label: 'Image',
              directory: 'public/images/artworks',
              publicPath: '/images/artworks/',
              validation: { isRequired: true },
            }),
            alt: fields.text({ label: 'Image description (alt text)' }),
          }),
          {
            label: 'More images',
            description: 'Extra images that visitors can swipe through',
            itemLabel: (props) => props.fields.alt.value || 'Image',
          },
        ),
      },
    }),
  },
});