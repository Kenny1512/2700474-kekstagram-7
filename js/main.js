import { generatePhotos } from './functions.js';
import { renderThumbnails } from './thumbnails.js';
import { initUploadForm } from './form.js';
import { initScale } from './scale.js';
import { initEffects } from './effect.js';

initScale();
initEffects();

const photos = generatePhotos(25);
renderThumbnails(photos);
initUploadForm();
