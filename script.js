const inviteScreen = document.getElementById('inviteScreen');
const giftScreen = document.getElementById('giftScreen');
const bouquetScreen = document.getElementById('bouquetScreen');
const letterOverlay = document.getElementById('letterOverlay');
const toast = document.getElementById('toast');

function showScreen(screen) {
  document.querySelectorAll('.screen').forEach(item => item.classList.remove('active'));
  screen.classList.add('active');
}

document.getElementById('viewBouquet').addEventListener('click', () => {
  showScreen(giftScreen);
});

document.getElementById('openGift').addEventListener('click', () => {
  const giftButton = document.getElementById('openGift');
  giftButton.classList.add('opening');
  giftButton.style.transform = 'scale(.82)';
  giftButton.style.opacity = '0';
  giftButton.style.transition = 'opacity .65s ease, transform .65s ease';

  setTimeout(() => {
    showScreen(bouquetScreen);
    giftButton.style.opacity = '';
    giftButton.style.transform = '';
    giftButton.classList.remove('opening');
  }, 520);
});

function openLetter() {
  letterOverlay.classList.add('open');
  letterOverlay.setAttribute('aria-hidden', 'false');
}
function closeLetter() {
  letterOverlay.classList.remove('open');
  letterOverlay.setAttribute('aria-hidden', 'true');
}
document.getElementById('openLetter').addEventListener('click', openLetter);
document.getElementById('closeLetter').addEventListener('click', closeLetter);
letterOverlay.addEventListener('click', event => {
  if (event.target === letterOverlay) closeLetter();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLetter();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}
document.getElementById('shareButton').addEventListener('click', async () => {
  const shareData = {
    title: 'A bouquet for you 🌸',
    text: 'Someone made a little digital bouquet just for you.',
    url: window.location.href
  };
  if (navigator.share) {
    try { await navigator.share(shareData); }
    catch (error) { if (error.name !== 'AbortError') showToast('Sharing is unavailable right now.'); }
  } else if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Bouquet link copied!');
    } catch {
      showToast('Copy this page link to share your bouquet.');
    }
  } else {
    showToast('Copy this page link to share your bouquet.');
  }
});
