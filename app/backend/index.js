import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import multer from 'multer';
import retrieveImages from './getImages.js';
import { hostname } from 'node:os';
import getDirname from './getDirname.js';
const __dirname = getDirname(import.meta);

const app = express();
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, __dirname + '/uploads');
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});
const uploads = multer({ storage });

const port = process.env.PORT || 80;
const host = process.env.HOST || hostname();
const url = `http://${host}${port === 80 || port === 443 ? '' : `:${port}`}`;

// middleware
app.use(morgan('tiny'));
app.use('/images', express.static('./images'), express.static('./uploads'));
app.use(express.json());
app.use(
  cors({
    origin: ['http://localhost:3000'],
  }),
);

const apiPath = '/api/v1';

app.get(`${apiPath}/status`, (req, res) => {
  return res.status(200).json({
    status: 'alive',
  });
});

app.get(`${apiPath}/images`, (req, res) => {
  const urls = structuredClone(retrieveImages());
  let maxCount = null;
  if (req.query['count']) {
    const count = Math.trunc(Number(req.query.count));
    if (count > 0) {
      maxCount = count;
    }
  }

  for (const [key, imageName] of Object.entries(urls)) {
    if (maxCount !== null && key > maxCount) {
      delete urls[key];
      continue;
    }

    // construct image urls
    urls[key] = `${url}/images/${imageName}`;
  }

  return res.status(200).json(urls);
});

app.get(`${apiPath}/images/:id`, (req, res) => {
  const urls = retrieveImages();
  const imageKey = req.params.id;

  if (imageKey <= 0 || imageKey > Object.keys(urls).length) {
    return res.status(404).json({
      error: {
        message: 'Image not found',
        code: 404,
      },
    });
  }

  return res.status(200).json({
    image: `${url}/images/${urls[imageKey]}`,
  });
});

app.post(`${apiPath}/images/upload`, uploads.array('files'), (req, res) => {
  return res.status(201).json({
    status: {
      message: 'Files created',
      code: 201,
    },
  });
});

app.get('/*splat', (req, res) => {
  return res.status(404).json({
    error: {
      message: 'This route does not exist!',
      code: 404,
    },
  });
});

app.listen(port, () => {
  console.log(`Server started on ${url}`);
});
