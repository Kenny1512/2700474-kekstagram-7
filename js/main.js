import { renderThumbnails } from './thumbnails.js';
import { initUploadForm } from './form.js';
import { initScale } from './scale.js';
import { initEffects } from './effect.js';
import { getData } from './api.js';
import { showAlert } from './message.js';
import { initFilter, getFilteredPictures } from './filter.js';
import { debounce } from './functions.js';

initUploadForm();
initScale();
initEffects();

const debouncedRenderThumbnails = debounce(renderThumbnails);

getData()
  .then((photos) => {
    initFilter(photos, debouncedRenderThumbnails);
    renderThumbnails(getFilteredPictures());
  })
  .catch((err) => {
    showAlert(err.message);
  });
