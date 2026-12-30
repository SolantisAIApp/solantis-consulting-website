import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './project';

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: { appId: 'ru486jrro5klsj8p1x0etpb0', autoUpdates: true },
});
