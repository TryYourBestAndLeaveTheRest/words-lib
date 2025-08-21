import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const wordLists = path.join(__dirname, 'words_alpha.txt');

export default wordLists;