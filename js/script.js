const media = {
  name: 'Ayesha',
  nickname: 'Ayushuu',
  images: [
    'assets/images/ayushuu-photo-1.jpeg',
    'assets/images/ayushuu-photo-10.jpeg',
    'assets/images/ayushuu-photo-2.jpeg',
    'assets/images/ayushuu-photo-3.jpeg',
    'assets/images/ayushuu-photo-4.jpeg',
    'assets/images/ayushuu-photo-5.jpeg',
    'assets/images/ayushuu-photo-6.jpeg',
    'assets/images/ayushuu-photo-7.jpeg',
    'assets/images/ayushuu-photo-8.jpeg',
    'assets/images/ayushuu-photo-9.jpeg'
  ],
  videos: [
    'assets/videos/ayushuu-video-1.mp4',
    'assets/videos/ayushuu-video-10.mp4',
    'assets/videos/ayushuu-video-11.mp4',
    'assets/videos/ayushuu-video-12.mp4',
    'assets/videos/ayushuu-video-13.mp4',
    'assets/videos/ayushuu-video-14.mp4',
    'assets/videos/ayushuu-video-15.mp4',
    'assets/videos/ayushuu-video-16.mp4',
    'assets/videos/ayushuu-video-17.mp4',
    'assets/videos/ayushuu-video-18.mp4',
    'assets/videos/ayushuu-video-19.mp4',
    'assets/videos/ayushuu-video-2.mp4',
    'assets/videos/ayushuu-video-20.mp4',
    'assets/videos/ayushuu-video-21.mp4',
    'assets/videos/ayushuu-video-3.mp4',
    'assets/videos/ayushuu-video-4.mp4',
    'assets/videos/ayushuu-video-5.mp4',
    'assets/videos/ayushuu-video-6.mp4',
    'assets/videos/ayushuu-video-7.mp4',
    'assets/videos/ayushuu-video-8.mp4',
    'assets/videos/ayushuu-video-9.mp4'
  ]
};

const introVideo = document.getElementById('introVideo');
const img = document.getElementById('profileImg');
if (img) {
  img.src = 'assets/images/ayushuu-photo-4.jpeg';
  img.alt = 'Ayushuu profile photo';
}
if (introVideo) {
  introVideo.muted = true;
  introVideo.play().catch(() => {});
  introVideo.onended = () => {
    startProfiles();
  };
}
const heroEl = document.querySelector('.hero');
if (heroEl) {
  heroEl.style.backgroundImage = "url('assets/images/ayushuu-photo-8.jpeg')";
  heroEl.style.backgroundPosition = 'right center';
  heroEl.style.backgroundSize = 'contain';
  heroEl.style.backgroundRepeat = 'no-repeat';
}

const sections = window.ayushuuSections || [];
const items = sections.flatMap(section => section.items);

const content = document.getElementById('content');
sections.forEach((sectionInfo, sectionIndex) => {
  const section = document.createElement('section');
  section.className = 'section';
  section.id = sectionIndex === 1 ? 'memories' : '';
  section.innerHTML = `<h2>${sectionInfo.title}</h2><div class="row"></div>`;
  content.appendChild(section);

  const row = section.querySelector('.row');
  sectionInfo.items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-media">
        <img src="${item.image}" alt="${item.title} cover" loading="lazy">
        <div class="playdot">▶</div>
      </div>
      <div class="card-info">
        <span class="card-kicker">Memory</span>
        <strong>${item.title}</strong>
        <small>${item.meta}</small>
      </div>
    `;
    card.onclick = () => openDetail(item);
    row.appendChild(card);
  });
});

function openDetail(item) {
  detailModal.classList.remove('hidden');
  detailImg.src = item.image;
  detailImg.alt = `${item.title} cover image`;
  detailTitle.textContent = item.title;
  detailMeta.textContent = item.meta;
  detailDesc.textContent = item.desc;
  detailPlay.onclick = () => openPlayer(item);
  detailList.onclick = () => toggleList(item);
}

function openPlayer(item) {
  detailModal.classList.add('hidden');
  playerModal.classList.remove('hidden');
  playerTitle.textContent = item.title;
  video.src = item.video;
  video.play().catch(() => {});
}

function toggleList(item) {
  let savedList = JSON.parse(localStorage.getItem('ayushuuList') || '[]');
  let hasItem = savedList.some(x => x.id === item.id);
  savedList = hasItem ? savedList.filter(x => x.id !== item.id) : [...savedList, item];
  localStorage.setItem('ayushuuList', JSON.stringify(savedList));
  detailList.textContent = hasItem ? '＋ My List' : '✓ My List';
  heroList.textContent = hasItem ? '＋ My List' : '✓ My List';
}

function closeModals() {
  document.querySelectorAll('.modal').forEach(modal => modal.classList.add('hidden'));
  video.pause();
  video.removeAttribute('src');
  video.load();
}

document.querySelectorAll('[data-close]').forEach(button => {
  button.onclick = closeModals;
});

const skipButton = document.getElementById('skip');
if (skipButton) {
  skipButton.onclick = () => startProfiles();
}
document.querySelectorAll('[data-enter]').forEach(profile => {
  profile.onclick = () => enterApp();
});

function startProfiles() {
  intro.classList.add('hidden');
  profiles.classList.remove('hidden');
}

function enterApp() {
  profiles.classList.add('hidden');
  app.style.opacity = 1;
  window.scrollTo(0, 0);
}

setTimeout(() => {
  if (!document.getElementById('intro').classList.contains('hidden')) {
    startProfiles();
  }
}, 6500);

document.getElementById('heroPlay').onclick = () => openPlayer(items[0]);
document.getElementById('heroList').onclick = () => toggleList(items[0]);
document.getElementById('searchBtn').onclick = () => {
  searchModal.classList.remove('hidden');
  search.focus();
};

search.oninput = () => {
  let query = search.value.toLowerCase();
  results.innerHTML = items.filter(item => item.title.toLowerCase().includes(query)).map(item => `
    <div class="search-result-row" data-id="${item.id}">
      ${item.title}
      <small>${item.meta}</small>
    </div>
  `).join('') || '<p class="search-empty">Nothing found. Maybe that memory hasn’t happened yet.</p>';

  results.querySelectorAll('[data-id]').forEach(element => {
    element.onclick = () => openDetail(items[+element.dataset.id]);
  });
};

document.getElementById('creditsBtn').onclick = () => {
  birthday.classList.add('hidden');
  credits.classList.remove('hidden');
};

document.getElementById('replay').onclick = () => location.reload();
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30));

const birthdayBtn = document.createElement('button');
birthdayBtn.className = 'btn primary floating-birthday-btn';
birthdayBtn.textContent = 'Birthday Special';
birthdayBtn.onclick = () => birthday.classList.remove('hidden');
document.body.appendChild(birthdayBtn);
