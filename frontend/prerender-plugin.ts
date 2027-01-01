import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { runnerImport, type Plugin } from 'vite';

interface DocumentsModule {
  buildFiles(template: string): { path: string; content: string }[];
}

const DOCUMENTS_MODULE = path.resolve(import.meta.dirname, 'src/prerender/documents.ts');

/** Po buildzie zapisuje strony z gotową treścią, mapę strony, robots.txt i pliki dla botów AI. */
export function prerenderPlugin(outDir: string, sharedDir: string): Plugin {
  return {
    name: 'omniframe-prerender',
    apply: 'build',
    async closeBundle(error?: Error) {
      if (error) {
        return;
      }
      const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
      const { module } = await runnerImport<DocumentsModule>(DOCUMENTS_MODULE, {
        resolve: { alias: { '@shared': sharedDir } },
      });
      const files = module.buildFiles(template);
      await Promise.all(
        files.map(async (file) => {
          const target = path.join(outDir, file.path);
          await mkdir(path.dirname(target), { recursive: true });
          await writeFile(target, file.content);
        }),
      );
      this.info(`prerendered ${files.length} files`);
    },
  };
}
