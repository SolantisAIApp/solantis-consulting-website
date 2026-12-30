import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { dataset, projectId } from './project';
import { questionType } from './schema-types/question';

export default defineConfig({
  title: 'Solantis Consulting',
  projectId,
  dataset,
  schema: { types: [questionType] },
  plugins: [
    structureTool({
      structure: (builder) =>
        builder
          .documentTypeList(questionType.name)
          .title('Questions')
          .defaultOrdering([{ field: 'position', direction: 'asc' }]),
    }),
  ],
});
