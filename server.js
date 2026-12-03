import express from 'express';
import { randomBytes } from 'node:crypto';

const app = express();
const urls = new Map();
app.use(express.json());

function generateShortCode() {
  let shortCode;

  do {
    shortCode = randomBytes(6).toString('base64url');
  } while (urls.has(shortCode));

  return shortCode;
}

app.get('/', (req, res) => {
  res.send('Hello from my backend!');
});

app.post('/api/shorten', (req, res) => {
  const url = req.body.url;

  // Check if a URL was provided
  if (!url) {
    return res.status(400).json({
      error: 'Please provide a URL.',
    });
  }

  // Check if the URL is a string
  if (typeof url !== 'string') {
    return res.status(400).json({
      error: 'URL must be a string.',
    });
  }

  // Check if the URL is valid
  let parsedUrl;

  try {
    parsedUrl = new URL(url);
  } catch {
    return res.status(400).json({
      error: 'Invalid URL format.',
    });
  }

  // Only allow HTTP and HTTPS
  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    return res.status(400).json({
      error: 'Only HTTP and HTTPS URLs are supported.',
    });
  }

  // URL passed all validation checks
  const shortCode = generateShortCode();

  urls.set(shortCode, url);

  res.json({
    message: 'URL shortened successfully!',
    originalUrl: url,
    shortCode: shortCode,
  });
});

app.get('/:shortCode', (req, res) => {
  const shortCode = req.params.shortCode;

  const originalUrl = urls.get(shortCode);

  if (!originalUrl) {
    return res.status(404).send('Short URL not found.');
  }

  res.redirect(originalUrl);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
