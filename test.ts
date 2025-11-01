import { createProcessor as createMdxProcessor } from '@mdx-js/mdx';
import { VFile } from 'vfile';
import fs from 'node:fs';
import path from 'node:path';


const mdxProcessor = createMdxProcessor({
    providerImportSource: '@mdx-js/react',
    format: 'mdx',
});

const vfile = new VFile({
    value: await fs.promises.readFile('./content.mdx', 'utf-8'),
    path: path.resolve('./content.mdx'),
});

await mdxProcessor.process(vfile).then((result) => ({
    content: result.toString(),
    data: result.data,
}))
console.log('Done')