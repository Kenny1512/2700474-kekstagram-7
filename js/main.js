import { renderThumbnails } from './thumbnails.js';
import { initUploadForm } from './form.js';
import { initScale } from './scale.js';
import { initEffects } from './effect.js';
import { getData } from './api.js';
import { showAlert } from './message.js';

initUploadForm();
initScale();
initEffects();

getData()
  .then((photos) => {
    renderThumbnails(photos);
  })
  .catch((err) => {
    showAlert(err.message);
  });
