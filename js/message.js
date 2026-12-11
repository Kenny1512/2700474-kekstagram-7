const ALERT_SHOW_TIME = 5000;

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

const showAlert = (message) => {
  const alertContainer = document.createElement('div');
  alertContainer.classList.add('data-error');
  alertContainer.style.zIndex = '100';
  alertContainer.style.position = 'fixed';
  alertContainer.style.left = '0';
  alertContainer.style.top = '0';
  alertContainer.style.right = '0';
  alertContainer.style.padding = '12px 10px';
  alertContainer.style.fontSize = '18px';
  alertContainer.style.textAlign = 'center';
  alertContainer.style.backgroundColor = '#e94e4e';
  alertContainer.style.color = '#ffffff';
  alertContainer.textContent = message;

  document.body.append(alertContainer);

  setTimeout(() => {
    alertContainer.remove();
  }, ALERT_SHOW_TIME);
};

const showMessage = (templateElement, buttonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  messageElement.style.zIndex = '10';
  const closeButtonElement = messageElement.querySelector(buttonSelector);

  const onDocumentKeydown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  };

  const onOverlayClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);
  }

  closeButtonElement.addEventListener('click', closeMessage);
  messageElement.addEventListener('click', onOverlayClick);
  document.addEventListener('keydown', onDocumentKeydown, true);

  document.body.append(messageElement);
};

const showSuccessMessage = () => showMessage(successTemplateElement, '.success__button');
const showErrorMessage = () => showMessage(errorTemplateElement, '.error__button');

export { showAlert, showSuccessMessage, showErrorMessage };
