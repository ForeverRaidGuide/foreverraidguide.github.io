function openFeedback() {
  const byId = id => document.getElementById(id);
  const onyx = !byId('onyxia').hidden,
    barrow = !byId('barrow').hidden;
  const summit = !byId('hyjal').hidden;
  byId('feedback-raid').value = summit ? 'Hyjal Summit' : onyx ? "Onyxia's Lair" : barrow ? 'The Barrow Deeps' : 'Raid selection';
  byId('feedback-boss').value = summit ? 'Bandalar, Summit Guardian' : onyx ? 'Onyxia' : barrow ? byId('boss').selectedOptions[0].textContent : '';
  byId('feedback-step').value = summit ? byId('hy-name').textContent : onyx ? byId('on').textContent : barrow ? byId('name').textContent : '';
  byId('feedback-page').value = location.href.split('#')[0];
  byId('feedback-status').textContent = '';
  byId('feedback-panel').hidden = false;
  byId('feedback-message').focus();
}
function closeFeedback() {
  document.getElementById('feedback-panel').hidden = true;
}
document.getElementById('feedback-panel').addEventListener('click', e => {
  if (e.target.id === 'feedback-panel') closeFeedback();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !document.getElementById('feedback-panel').hidden) closeFeedback();
});
document.getElementById('feedback-form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget,
    submit = document.getElementById('feedback-submit'),
    status = document.getElementById('feedback-status');
  submit.disabled = true;
  submit.textContent = translate('Sending…');
  status.textContent = '';
  try {
    const response = await fetch('https://formspree.io/f/mljnlklq', {
      method: 'POST',
      body: new FormData(form),
      headers: {
        Accept: 'application/json'
      }
    });
    if (!response.ok) throw Error('Submission failed');
    form.reset();
    status.textContent = translate('Thank you! Your feedback has been sent.');
  } catch (err) {
    status.textContent = translate('Could not send feedback. Please try again.');
  } finally {
    submit.disabled = false;
    submit.textContent = translate('Send feedback');
  }
});

