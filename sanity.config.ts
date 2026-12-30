import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './src/sanity/schemaTypes';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  name: 'aranya-ubud',
  title: 'Aranya Ubud — Studio Konten',
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Konten')
          .items([
            S.listItem()
              .title('Konten Situs')
              .id('siteContent')
              .child(S.document().schemaType('siteContent').documentId('siteContent').title('Konten Situs')),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
  document: {
    // Hanya ada satu dokumen konten; cegah pembuatan duplikat dari menu "create".
    newDocumentOptions: () => [],
  },
});
