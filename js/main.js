import { generatePhotos } from './functions.js';
import { renderThumbnails } from './thumbnails.js';
import { initUploadForm } from './form.js';

const photos = generatePhotos(25);
renderThumbnails(photos);
initUploadForm();
