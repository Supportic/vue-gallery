import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export default function getDirname(meta){
  const __filename = fileURLToPath(meta.url);
  return dirname(__filename);
}