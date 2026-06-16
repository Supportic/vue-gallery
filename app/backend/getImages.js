import { readdirSync, Dirent } from 'node:fs';
import { resolve, extname } from 'node:path';
import getDirname from './getDirname.js';
const __dirname = getDirname(import.meta);

const getFiles = (directory) => {
  const validMimeTypes = ['jpg', 'jpeg', 'png', 'svg', 'webp'];

  try {
    return readdirSync(resolve(__dirname, directory), {
      withFileTypes: true,
      encoding: 'utf-8',
    })
      .filter(
        (dirent) =>
          !dirent.isDirectory() &&
          validMimeTypes.includes(extname(dirent.name).slice(1).toLowerCase()),
      )
      .map((dirent) => dirent.name);
  } catch (error) {
    throw error;
  }
};

const retrieveImages = () => {
  let files = getFiles('./images');
  files = [...files, ...getFiles('./uploads')];

  const fileNames = {};

  for (let i = 0; i < files.length; i++) {
    fileNames[i + 1] = files[i];
  }

  return fileNames;
};

export default retrieveImages;
