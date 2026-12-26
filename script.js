const menuButton = document.querySelector('.menu-button');
const menuPanel = document.querySelector('.menu-panel');
const scrim = document.querySelector('.menu-scrim');

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuPanel.setAttribute('aria-hidden', String(!open));
}
menuButton?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
scrim?.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

const slides = [...document.querySelectorAll('.slide')];
const progress = document.querySelector('.progress i');
let active = 0;

function showSlide(index) {
  active = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === active));
  if (progress) progress.style.transform = `scaleX(${(active + 1) / slides.length})`;
}
document.querySelector('.next')?.addEventListener('click', () => showSlide(active + 1));
document.querySelector('.previous')?.addEventListener('click', () => showSlide(active - 1));
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') showSlide(active + 1);
  if (event.key === 'ArrowLeft') showSlide(active - 1);
});

const processPages = {
  'mystic-woods.html': ['mystic-woods-process.html', 'Behind the scenes: Mystic Woods'],
  'bad-apple.html': ['bad-apple-process.html', 'Behind the scenes: Bad Apple'],
  'ascended.html': ['ascended-process.html', 'Behind the scenes: Ascended'],
  'oc-crawler.html': ['oc-crawler-process.html', 'Behind the scenes: OC Crawler'],
  'd20-matching.html': ['d20-matching-process.html', 'Behind the scenes: D20 Matching'],
  'other-work.html': ['other-work-process.html', 'Behind the scenes: Other Work'],
};

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const processPage = processPages[currentPage];
let referrerMeta = document.querySelector('meta[name="referrer"]');
if (!referrerMeta) {
  referrerMeta = document.createElement('meta');
  referrerMeta.name = 'referrer';
  document.head.append(referrerMeta);
}
referrerMeta.content = 'strict-origin-when-cross-origin';

const projectEmbeds = {
  'mystic-woods.html': {
    name: 'Mystic Woods',
    gameSrc: 'https://itch.io/embed-upload/21914254?color=333333',
    youtubeSrc: 'https://youtu.be/r2pntseYOII',
  },
  'bad-apple.html': {
    name: 'Bad Apple in p5.js',
    gameSrc: '',
    youtubeSrc: 'https://www.youtube.com/embed/1_MYwNaXWIo?si=Myu9FFR0BHccjI-Y',
    p5EditorUrl: 'https://editor.p5js.org/Saritphon/sketches/Qvlw_-7pz',
  },
  'ascended.html': {
    name: 'Ascended',
    gameSrc: 'https://itch.io/embed-upload/15036882?color=333333',
    youtubeSrc: 'https://youtu.be/q_8YXK-ahv0?si=mN4FGeFsEOibsNcZ',
  },
  'oc-crawler.html': {
    name: 'OC Crawler',
    gameSrc: 'https://saridpon.github.io/OC-Crawler-Test-host/',
    youtubeSrc: 'https://youtu.be/Le8sNHJDgVE',
  },
  'd20-matching.html': { name: 'D20 Matching Game', gameSrc: 'https://itch.io/embed-upload/21953751?color=333333', youtubeSrc: 'https://youtu.be/R9doE1HryWo?si=E8pjcH2cFmK6nu3B' },
};

// Three gallery images for each project page.
const projectGalleryImages = {
  'mystic-woods.html': [
    'image/Mystics wood/Mystics wood Preview1.png',
    'image/Mystics wood/Mystics wood Preview2.png',
    'image/Mystics wood/Mystics wood Preview3.png',
  ],
  'bad-apple.html': [
    'image/Badapple/Badapple Preview1.png',
    'image/Badapple/Badapple Preview2.png',
    'image/Badapple/Badapple Preview3.png',
  ],
  'ascended.html': [
    'image/Ascended/Ascended Preview1.png',
    'image/Ascended/Ascended Preview2.png',
    'image/Ascended/Ascended Preview3.png',
  ],
  'oc-crawler.html': [
    'image/OC Crawler/OC Crawler Preview1.png',
    'image/OC Crawler/OC Crawler Preview2.png',
    'image/OC Crawler/OC Crawler Preview3.png',
  ],
  'd20-matching.html': ['image/D20 Matching.png', 'image/D20 Matchiing game/DND PIC 2.png', 'image/D20 Matchiing game/DND PIC 2.png'],
};

function toYouTubeEmbedUrl(url) {
  if (!url) return '';

  try {
    const parsedUrl = new URL(url);
    const videoId = parsedUrl.hostname.includes('youtu.be')
      ? parsedUrl.pathname.slice(1)
      : parsedUrl.searchParams.get('v') || parsedUrl.pathname.split('/').filter(Boolean).pop();

    return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
  } catch {
    return '';
  }
}

if (processPage) {
  const processLink = document.querySelector('.next-page-link');
  if (processLink) {
    processLink.href = processPage[0];
    processLink.innerHTML = `${processPage[1]} <span>↗</span>`;
  }

  const projectCard = document.querySelector('.project-card');
  const heroImage = document.querySelector('.project-hero-image img');
  const projectEmbed = projectEmbeds[currentPage];
  if (projectCard && heroImage && projectEmbed) {
    const gallery = document.createElement('section');
    gallery.className = 'project-media-gallery';
    gallery.innerHTML =
      '<p class="eyebrow">Game gallery / 03 images</p><h2>Inside the project.</h2><div class="game-image-canvas"></div>';

    const imageCanvas = gallery.querySelector('.game-image-canvas');
    const galleryImages = projectGalleryImages[currentPage] || [heroImage.getAttribute('src')];
    for (const [imageIndex, imagePath] of galleryImages.entries()) {
      const image = document.createElement('img');
      image.src = imagePath;
      image.alt = `${heroImage.alt} — game image ${imageIndex + 1}`;
      image.loading = 'lazy';
      imageCanvas.append(image);
    }

    const gameEmbed = projectEmbed.gameSrc
      ? `<iframe title="Play ${projectEmbed.name}" src="${projectEmbed.gameSrc}" allowfullscreen></iframe>`
      : `<iframe title="${projectEmbed.name} game, not available yet" srcdoc="<p>The game link is not available yet.</p>"></iframe>`;
    const youtubeUrl = toYouTubeEmbedUrl(projectEmbed.youtubeSrc);
    const youtubeEmbed = youtubeUrl
      ? `<iframe title="${projectEmbed.name} on YouTube" src="${youtubeUrl}" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`
      : `<iframe title="${projectEmbed.name} video, not available yet" srcdoc="<p>The video is not available yet.</p>"></iframe>`;

    const embedSlots = projectEmbed.p5EditorUrl
      ? `<div class="embed-slot"><h3>${projectEmbed.name} / YouTube</h3>${youtubeEmbed}<a class="p5-editor-link" href="${projectEmbed.p5EditorUrl}" target="_blank" rel="noopener noreferrer">Open in p5.js editor ↗</a></div>`
      : `<div class="embed-slot"><h3>${projectEmbed.name}</h3>${gameEmbed}</div><div class="embed-slot"><h3>${projectEmbed.name} / YouTube</h3>${youtubeEmbed}</div>`;

    const embeds = document.createElement('section');
    embeds.className = 'game-embeds';
    embeds.innerHTML = `
      <p class="eyebrow">Play & watch</p>
      <h2>Related links</h2>
      <div class="embed-stack">${embedSlots}</div>`;

    projectCard.before(gallery, embeds);
  }
}

for (const image of document.querySelectorAll('.game-image-canvas img')) {
  image.title = 'Double-click to view larger';
  image.addEventListener('dblclick', () => openGalleryLightbox(image));
}

function openGalleryLightbox(sourceImage) {
  const lightbox = document.createElement('div');
  lightbox.className = 'gallery-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Expanded image');
  lightbox.innerHTML = `<button type="button" class="gallery-lightbox-close" aria-label="Close expanded image">×</button><img src="${sourceImage.src}" alt="${sourceImage.alt}" />`;

  const closeLightbox = () => lightbox.remove();
  lightbox.querySelector('.gallery-lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function closeOnEscape(event) {
    if (event.key === 'Escape') {
      closeLightbox();
      document.removeEventListener('keydown', closeOnEscape);
    }
  });

  document.body.append(lightbox);
  lightbox.querySelector('.gallery-lightbox-close').focus();
}
