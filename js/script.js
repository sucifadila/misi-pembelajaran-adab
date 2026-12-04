
/* =========================================
   PETUALANGAN ALYA
   4 MATERI + VIDEO SEEKER + KUIS INTERAKTIF
========================================= */

const $ = (id) => document.getElementById(id);

// ELEMENT HALAMAN
const homeScreen = $('homeScreen');
const sceneIntro = $('sceneIntro');
const storySection = $('storySection');
const outroScreen = $('outroScreen');
const quizSection = $('quizSection');

const sceneVideo = $('sceneVideo');
const videoFrame = $('videoFrame');
const videoNarration = $('videoNarration');

const episodeTitle = $('episodeTitle');
const episodeProgressText = $('episodeProgressText');
const episodeProgressBar = $('episodeProgressBar');

const sceneIntroNumber = $('sceneIntroNumber');
const sceneIntroTitle = $('sceneIntroTitle');
const sceneIntroDescription = $('sceneIntroDescription');

const sceneLabel = $('sceneLabel');
const sceneCounter = $('sceneCounter');
const sceneDescription = $('sceneDescription');

const moralPanel = $('moralPanel');
const moralTitle = $('moralTitle');
const moralMessage = $('moralMessage');

const videoSeek = $('videoSeek');
const currentTimeLabel = $('currentTimeLabel');
const durationLabel = $('durationLabel');

const fullscreenButton = $('fullscreenButton');
const fullscreenExitButton = $('fullscreenExitButton');

// =========================================
// DATA MATERI
// =========================================

const episodes = {
  1: {
    topic: 'Adab terhadap Orang Tua',
    videoLabel: 'ADAB 1 — MENGHORMATI ORANG TUA',
    video: [
      {
        src: 'assets/video/adab-1.mp4',
        label: 'Menghormati Orang Tua',
        description: 'Perhatikan cerita Alya saat bersama Ibu.',
        moralTitle: 'Sayangi Orang Tua',
        moral: 'Hormati dan sayangi Ayah serta Ibu. Dengarkan nasihat mereka, berbicaralah dengan sopan, dan bantulah mereka dengan ikhlas.'
      }
    ]
  },

  2: {
    topic: 'Adab terhadap Guru',
    videoLabel: 'ADAB 2 — MENGHORMATI GURU',
    video: [
      {
        src: 'assets/video/adab2_menghormati_guru.mp4',
        label: 'Menghormati Guru',
        description: 'Perhatikan sikap Alya saat berada di sekolah.',
        moralTitle: 'Hormati Gurumu',
        moral: 'Dengarkan penjelasan guru, bersikap sopan, dan ucapkan salam ketika bertemu. Guru membantu kita mendapatkan ilmu.'
      }
    ]
  },

  3: {
    topic: 'Adab terhadap Teman',
    videoLabel: 'ADAB 3 — MENYAYANGI TEMAN',
    video: [
      {
        src: 'assets/video/adab3_adegan1.mp4',
        label: 'Adegan 1: Membantu Teman',
        description: 'Perhatikan bagaimana Alya dan Doni membantu Najwa.',
        moralTitle: 'Saling Membantu',
        moral: 'Ketika teman membutuhkan bantuan, bantulah dengan tulus. Teman yang baik saling peduli dan tidak membiarkan temannya kesulitan.'
      },
      {
        src: 'assets/video/adab3_adegan2.mp4',
        label: 'Adegan 2: Mau Berbagi',
        description: 'Perhatikan sikap Alya dan Doni saat bermain bersama.',
        moralTitle: 'Senang Berbagi',
        moral: 'Berbagi membuat teman merasa senang. Mari bermain bersama, saling menghargai, dan tidak bersikap pelit.'
      }
    ]
  },

  4: {
    topic: 'Adab terhadap Lingkungan',
    videoLabel: 'ADAB 4 — MENJAGA LINGKUNGAN',
    video: [
      {
        src: 'assets/video/adab4_adegan1.mp4',
        label: 'Menjaga Kebersihan Lingkungan',
        description: 'Perhatikan bagaimana Alya dan Doni menjaga lingkungan.',
        moralTitle: 'Jaga Lingkungan Kita',
        moral: 'Buanglah sampah pada tempatnya dan jagalah kebersihan di sekitar kita. Lingkungan yang bersih membuat semua orang nyaman.'
      }
    ]
  }
};

// STATUS MATERI
let selectedEpisode = 1;
let activeEpisode = 1;
let activeVideoIndex = 0;

const completedEpisodes = new Set();

let isSeeking = false;

// =========================================
// MUSIK BERANDA
// =========================================

const homeMusicAudio = new Audio('assets/audio/musik-beranda.mp4');

homeMusicAudio.loop = true;
homeMusicAudio.preload = 'auto';

let musicStopTimer = null;
let musicEnabled = false;

let musicVolume = Number($('musicVolume').value) / 100;

homeMusicAudio.volume = musicVolume;

function updateMusicButton() {
  const button = $('homeMusicButton');
  const status = $('musicStatus');

  button.textContent = musicEnabled
    ? '♫ Matikan Musik'
    : '♫ Putar Musik';

  button.classList.toggle('is-playing', musicEnabled);

  status.textContent = musicEnabled
    ? 'Musik sedang diputar'
    : 'Musik belum diputar';
}

function stopHomeMusic() {
  musicEnabled = false;

  clearTimeout(musicStopTimer);
  musicStopTimer = null;

  homeMusicAudio.pause();
  homeMusicAudio.currentTime = 0;

  updateMusicButton();
}

async function startHomeMusic() {
  try {
    homeMusicAudio.volume = musicVolume;

    await homeMusicAudio.play();

    musicEnabled = true;

    clearTimeout(musicStopTimer);

    const minutes = Number($('musicDuration').value);

    musicStopTimer = setTimeout(() => {
      stopHomeMusic();
    }, minutes * 60 * 1000);

    updateMusicButton();

  } catch (error) {
    musicEnabled = false;
    updateMusicButton();

    $('musicStatus').textContent =
      'Musik gagal diputar. Periksa file MP4 dan lokasinya.';

    console.error('Musik tidak dapat diputar:', error);
  }
}

$('homeMusicButton').addEventListener('click', () => {
  if (musicEnabled) {
    stopHomeMusic();
  } else {
    startHomeMusic();
  }
});

$('musicVolume').addEventListener('input', (event) => {
  musicVolume = Number(event.target.value) / 100;

  homeMusicAudio.volume = musicVolume;

  $('musicVolumeValue').textContent =
    `${event.target.value}%`;
});

$('musicDuration').addEventListener('input', (event) => {
  $('musicDurationValue').textContent =
    `${event.target.value} menit`;

  if (musicEnabled) {
    clearTimeout(musicStopTimer);

    musicStopTimer = setTimeout(() => {
      stopHomeMusic();
    }, Number(event.target.value) * 60 * 1000);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && musicEnabled) {
    stopHomeMusic();
  }
});

// =========================================
// NAVIGASI HALAMAN
// =========================================

function showOnly(screen) {
  homeScreen.hidden = true;
  sceneIntro.hidden = true;
  storySection.hidden = true;
  outroScreen.hidden = true;
  quizSection.hidden = true;

  screen.hidden = false;
}

function updateOverallProgress() {
  const percent = completedEpisodes.size / 4 * 100;

  episodeProgressBar.style.width = `${percent}%`;

  episodeProgressText.textContent =
    `${completedEpisodes.size} dari 4 materi selesai`;
}

function selectEpisode(number) {
  selectedEpisode = number;

  document.querySelectorAll('.material-choice').forEach(button => {
    button.classList.toggle(
      'active',
      Number(button.dataset.episode) === number
    );
  });
}

document.querySelectorAll('.material-choice').forEach(button => {
  button.addEventListener('click', () => {
    selectEpisode(Number(button.dataset.episode));
  });
});

// =========================================
// PENGANTAR VIDEO
// =========================================

function showSceneIntroduction() {
  const episode = episodes[activeEpisode];
  const video = episode.video[activeVideoIndex];

  sceneVideo.pause();

  showOnly(sceneIntro);

  sceneIntroNumber.textContent =
    `ADAB ${String(activeEpisode).padStart(2, '0')} / ADEGAN ${activeVideoIndex + 1}`;

  sceneIntroTitle.textContent = video.label;
  sceneIntroDescription.textContent = video.description;

  $('sceneIntroStart').textContent =
    activeVideoIndex > 0
      ? 'Lanjut ke Adegan 2 →'
      : 'Mulai Menonton →';

  episodeTitle.textContent = episode.topic;

  updateOverallProgress();
}

function beginEpisode() {
  activeEpisode = selectedEpisode;
  activeVideoIndex = 0;

  stopHomeMusic();

  loadCurrentVideo();
  showSceneIntroduction();
}

$('homeStartButton').addEventListener('click', beginEpisode);

$('introBackButton').addEventListener('click', returnToHome);

$('sceneIntroStart').addEventListener('click', playCurrentVideo);

// =========================================
// FORMAT WAKTU VIDEO
// =========================================

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function updateVideoTimeline() {
  const duration = sceneVideo.duration;
  const currentTime = sceneVideo.currentTime;

  if (!Number.isFinite(duration) || duration <= 0) {
    currentTimeLabel.textContent = '00:00';
    durationLabel.textContent = '00:00';
    videoSeek.value = 0;
    videoSeek.disabled = true;
    return;
  }

  videoSeek.disabled = false;
  videoSeek.max = 1000;

  currentTimeLabel.textContent = formatTime(currentTime);
  durationLabel.textContent = formatTime(duration);

  if (!isSeeking) {
    videoSeek.value = Math.round(
      (currentTime / duration) * 1000
    );
  }
}

// =========================================
// SEMBUNYIKAN NARASI DI ATAS VIDEO
// =========================================

function hideVideoNarration() {
  if (!videoNarration) return;

  videoNarration.textContent = '';
  videoNarration.hidden = true;
  videoNarration.setAttribute('aria-hidden', 'true');
}

function updateVideoNarration() {
  hideVideoNarration();
}

function resetVideoNarration() {
  hideVideoNarration();
}

// =========================================
// PEMUTARAN VIDEO
// =========================================

function loadCurrentVideo() {
  const episode = episodes[activeEpisode];
  const video = episode.video[activeVideoIndex];

  sceneVideo.pause();
  sceneVideo.src = video.src;
  sceneVideo.load();

  sceneLabel.textContent = episode.videoLabel;

  sceneCounter.textContent =
    `Adab ${activeEpisode} · Adegan ${activeVideoIndex + 1}`;

  sceneDescription.textContent = video.description;

  videoSeek.value = 0;
  videoSeek.disabled = true;

  currentTimeLabel.textContent = '00:00';
  durationLabel.textContent = '00:00';

  $('storyMaterialStatus').textContent =
    `Materi ${activeEpisode} dari 4`;

  $('pauseButton').textContent = 'Ⅱ Jeda';

  moralPanel.hidden = true;

  resetVideoNarration();
}

async function playCurrentVideo() {
  stopHomeMusic();

  showOnly(storySection);
  moralPanel.hidden = true;

  hideVideoNarration();

  try {
    await sceneVideo.play();
  } catch (error) {
    alert('Video belum dapat diputar. Periksa nama dan lokasi file video.');
    console.error(error);
  }
}

sceneVideo.addEventListener('loadedmetadata', () => {
  updateVideoTimeline();
  hideVideoNarration();
});

sceneVideo.addEventListener('timeupdate', () => {
  updateVideoTimeline();
  hideVideoNarration();
});

videoSeek.addEventListener('input', () => {
  if (!Number.isFinite(sceneVideo.duration) || sceneVideo.duration <= 0) {
    return;
  }

  isSeeking = true;

  const targetTime =
    (Number(videoSeek.value) / 1000) * sceneVideo.duration;

  currentTimeLabel.textContent = formatTime(targetTime);
});

videoSeek.addEventListener('change', () => {
  if (!Number.isFinite(sceneVideo.duration) || sceneVideo.duration <= 0) {
    isSeeking = false;
    return;
  }

  sceneVideo.currentTime =
    (Number(videoSeek.value) / 1000) * sceneVideo.duration;

  isSeeking = false;

  updateVideoTimeline();
});

$('pauseButton').addEventListener('click', () => {
  if (sceneVideo.paused) {
    sceneVideo.play().catch(error => console.error(error));
    $('pauseButton').textContent = 'Ⅱ Jeda';
  } else {
    sceneVideo.pause();
    $('pauseButton').textContent = '▶ Lanjutkan';
  }
});

$('restartButton').addEventListener('click', () => {
  sceneVideo.currentTime = 0;

  sceneVideo.play().catch(error => console.error(error));

  $('pauseButton').textContent = 'Ⅱ Jeda';

  hideVideoNarration();
});

// =========================================
// LAYAR PENUH
// =========================================

fullscreenButton.addEventListener('click', async () => {
  try {
    if (videoFrame.requestFullscreen) {
      await videoFrame.requestFullscreen();
    } else if (videoFrame.webkitRequestFullscreen) {
      await videoFrame.webkitRequestFullscreen();
    } else if (sceneVideo.webkitEnterFullscreen) {
      sceneVideo.webkitEnterFullscreen();
    } else {
      alert('Fitur layar penuh tidak didukung oleh browser ini.');
    }
  } catch (error) {
    console.error('Mode layar penuh tidak tersedia:', error);
  }
});

fullscreenExitButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (document.webkitFullscreenElement) {
      document.webkitExitFullscreen();
    }
  } catch (error) {
    console.error('Tidak dapat keluar dari layar penuh:', error);
  }
});

function updateFullscreenButtons() {
  const isFullscreen =
    document.fullscreenElement === videoFrame ||
    document.webkitFullscreenElement === videoFrame;

  fullscreenButton.textContent = isFullscreen
    ? '⛶ Sedang Layar Penuh'
    : '⛶ Layar Penuh';

  fullscreenExitButton.hidden = !isFullscreen;
}

document.addEventListener('fullscreenchange', updateFullscreenButtons);
document.addEventListener('webkitfullscreenchange', updateFullscreenButtons);

// =========================================
// PESAN MORAL
// =========================================

function showMoralMessage() {
  const video = episodes[activeEpisode].video[activeVideoIndex];

  sceneVideo.pause();

  moralTitle.textContent = video.moralTitle;
  moralMessage.textContent = video.moral;

  moralPanel.hidden = false;

  moralPanel.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest'
  });
}

$('moralContinueButton').addEventListener('click', continueAfterMoral);

function continueAfterMoral() {
  moralPanel.hidden = true;

  const episode = episodes[activeEpisode];

  if (activeVideoIndex < episode.video.length - 1) {
    activeVideoIndex++;

    loadCurrentVideo();
    showSceneIntroduction();

    return;
  }

  completedEpisodes.add(activeEpisode);

  updateOverallProgress();
  showEpisodeOutro();
}

sceneVideo.addEventListener('ended', showMoralMessage);

// =========================================
// AKHIR MATERI
// =========================================

function showEpisodeOutro() {
  const episode = episodes[activeEpisode];

  showOnly(outroScreen);

  $('outroTitle').textContent = 'Materi Selesai!';

  $('outroMessage').textContent =
    `Kamu sudah menyelesaikan ${episode.topic}. Terus praktikkan adab baik dalam kehidupan sehari-hari, ya!`;

  const allCompleted = completedEpisodes.size === 4;

  if (allCompleted) {
    $('outroTitle').textContent = 'Semua Materi Selesai!';

    $('outroMessage').textContent =
      'Hebat! Kamu sudah menyelesaikan keempat materi adab. Sekarang saatnya menguji pemahamanmu melalui kuis!';
  }

  updateHomeQuizButton();
}

$('outroReplayButton').addEventListener('click', () => {
  activeVideoIndex = 0;

  loadCurrentVideo();
  showSceneIntroduction();
});

$('outroHomeButton').addEventListener('click', returnToHome);
$('outroQuizButton').addEventListener('click', showQuiz);

// =========================================
// KEMBALI KE BERANDA
// =========================================

function returnToHome() {
  stopHomeMusic();

  sceneVideo.pause();
  sceneVideo.removeAttribute('src');
  sceneVideo.load();

  moralPanel.hidden = true;

  showOnly(homeScreen);

  updateOverallProgress();
  updateHomeQuizButton();
}

$('backHomeButton').addEventListener('click', returnToHome);

$('brandHome').addEventListener('click', (event) => {
  event.preventDefault();
  returnToHome();
});

function updateHomeQuizButton() {
  $('homeQuizButton').hidden = false;
}

$('homeQuizButton').addEventListener('click', showQuiz);

// =========================================
// KUIS GABUNGAN 4 MATERI
// TOTAL 5 SOAL, MASING-MASING 20 POIN
// =========================================

const questions = [
  {
    question: 'Ketika bertemu dengan orang tua, sikap yang baik adalah ...',
    options: [
      'Berpura-pura tidak melihat',
      'Menyapa dengan sopan',
      'Berbicara keras',
      'Langsung pergi'
    ],
    answer: 1,
    explanation: 'Menyapa orang tua dengan sopan merupakan bentuk menghormati mereka.'
  },
  {
    question: 'Saat guru sedang menjelaskan pelajaran, kita sebaiknya ...',
    options: [
      'Mengobrol sendiri',
      'Bermain',
      'Mendengarkan dengan baik',
      'Mengganggu teman'
    ],
    answer: 2,
    explanation: 'Kita harus memperhatikan dan mendengarkan penjelasan guru.'
  },
  {
    question: 'Ketika melihat buku teman terjatuh, sikap yang baik adalah ...',
    options: [
      'Menertawakan',
      'Membiarkan saja',
      'Menyembunyikan buku',
      'Membantu mengambilnya'
    ],
    answer: 3,
    explanation: 'Saling membantu merupakan contoh adab baik terhadap teman.'
  },
  {
    question: 'Jika teman ingin meminjam mainan kita, sebaiknya ...',
    options: [
      'Berbagi jika memungkinkan',
      'Memarahinya',
      'Mengejeknya',
      'Merebut mainannya'
    ],
    answer: 0,
    explanation: 'Berbagi dan bermain bersama membuat pertemanan menjadi baik.'
  },
  {
    question: 'Apa yang harus kita lakukan jika melihat sampah di halaman sekolah?',
    options: [
      'Membiarkannya',
      'Membuangnya ke tempat sampah',
      'Menendangnya',
      'Menambah sampah'
    ],
    answer: 1,
    explanation: 'Menjaga kebersihan lingkungan adalah tanggung jawab bersama.'
  }
];

let questionIndex = 0;
let score = 0;
let answered = false;

const quizQuestionNumber = $('quizQuestionNumber');
const quizScore = $('quizScore');
const quizProgress = $('quizProgress');
const quizQuestion = $('quizQuestion');
const quizOptions = $('quizOptions');
const quizFeedback = $('quizFeedback');
const quizNext = $('quizNext');
const quizContainer = $('quizContainer');
const quizResult = $('quizResult');

// =========================================
// AUDIO JAWABAN BENAR DAN SALAH
// =========================================

const quizCorrectAudio = new Audio('assets/audio/jawaban-benar.mp4');
const quizWrongAudio = new Audio('assets/audio/jawaban-salah.mp4');

quizCorrectAudio.preload = 'auto';
quizWrongAudio.preload = 'auto';

function playQuizSound(isCorrect) {
  const selectedAudio = isCorrect
    ? quizCorrectAudio
    : quizWrongAudio;

  const otherAudio = isCorrect
    ? quizWrongAudio
    : quizCorrectAudio;

  otherAudio.pause();
  otherAudio.currentTime = 0;

  selectedAudio.pause();
  selectedAudio.currentTime = 0;

  selectedAudio.play().catch(error => {
    console.log('Audio kuis tidak dapat diputar:', error);
  });
}

// =========================================
// ANIMASI REAKSI ALYA - VERSI BARU
// TANGAN TERLIHAT + WAJAH LEBIH IMUT
// =========================================

function showQuizReaction(isCorrect) {
  document.querySelectorAll('.quiz-reaction').forEach(item => {
    item.remove();
  });

  const reaction = document.createElement('div');

  reaction.className = isCorrect
    ? 'quiz-reaction reaction-correct'
    : 'quiz-reaction reaction-wrong';

  const message = document.createElement('div');
  message.className = 'quiz-reaction-message';

  const character = document.createElement('div');
  character.className = 'quiz-alya';

  character.innerHTML = `
    <svg viewBox="0 0 220 245" xmlns="http://www.w3.org/2000/svg"
      role="img" aria-label="${isCorrect ? 'Alya sangat gembira' : 'Alya sedang sedih'}">

      <!-- TANGAN DAN LENGAN -->
      ${
        isCorrect
        ? `
          <path d="M76 157 Q52 139 39 104"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>

          <path d="M144 157 Q168 139 181 104"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>

          <!-- Tangan kiri -->
          <path d="M39 111 Q25 104 29 91 Q33 82 41 89
            L47 98 Q52 85 59 91 Q64 98 51 111Z"
            fill="#f2bd9e" stroke="#e9a98c" stroke-width="1.5"/>

          <!-- Tangan kanan -->
          <path d="M181 111 Q195 104 191 91 Q187 82 179 89
            L173 98 Q168 85 161 91 Q156 98 169 111Z"
            fill="#f2bd9e" stroke="#e9a98c" stroke-width="1.5"/>
        `
        : `
          <path d="M73 160 Q51 174 47 207"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>

          <path d="M147 160 Q169 174 173 207"
            fill="none" stroke="#fff" stroke-width="23"
            stroke-linecap="round"/>

          <!-- Tangan kiri -->
          <ellipse cx="47" cy="211" rx="10" ry="12"
            fill="#f2bd9e"/>

          <!-- Tangan kanan -->
          <ellipse cx="173" cy="211" rx="10" ry="12"
            fill="#f2bd9e"/>
        `
      }

      <!-- BADAN SERAGAM -->
      <path d="M53 224 Q55 157 82 148
        L138 148 Q165 157 167 224Z"
        fill="#fff" stroke="#e8dce2" stroke-width="2"/>

      <!-- Kerah -->
      <path d="M81 151 L110 177 L139 151"
        fill="#fff7fa" stroke="#e8dce2" stroke-width="2"/>

      <!-- Dasi merah -->
      <path d="M101 163 L110 176 L119 163
        L115 205 L110 211 L105 205Z"
        fill="#d94e88"/>

      <!-- Bagian bawah seragam -->
      <path d="M53 210 Q110 224 167 210
        L169 235 L51 235Z"
        fill="#d94e88"/>

      <!-- JILBAB PUTIH -->
      <path d="M110 12
        C65 12 37 43 37 91
        C37 123 49 143 42 174
        Q72 195 110 195
        Q148 195 178 174
        C171 143 183 123 183 91
        C183 43 155 12 110 12Z"
        fill="#fff" stroke="#e6dce2" stroke-width="3"/>

      <!-- WAJAH -->
      <ellipse cx="110" cy="94" rx="43" ry="49"
        fill="#f8c9ad"/>

      <!-- Bingkai wajah jilbab -->
      <path d="M67 78 Q72 36 110 32
        Q148 36 153 78"
        fill="none" stroke="#f3edf0"
        stroke-width="8" stroke-linecap="round"/>

      <!-- EKSPRESI WAJAH -->
      ${
        isCorrect
        ? `
          <!-- Mata senang -->
          <path d="M82 88 Q91 76 101 88"
            fill="none" stroke="#49313e"
            stroke-width="4" stroke-linecap="round"/>

          <path d="M119 88 Q129 76 138 88"
            fill="none" stroke="#49313e"
            stroke-width="4" stroke-linecap="round"/>

          <!-- Senyum lebar -->
          <path d="M91 108 Q110 132 129 108
            Q110 139 91 108Z"
            fill="#fff" stroke="#c76a75"
            stroke-width="2.5" stroke-linejoin="round"/>
        `
        : `
          <!-- Alis sedih -->
          <path d="M82 83 Q91 89 101 85"
            fill="none" stroke="#49313e"
            stroke-width="3.5" stroke-linecap="round"/>

          <path d="M119 85 Q129 89 138 83"
            fill="none" stroke="#49313e"
            stroke-width="3.5" stroke-linecap="round"/>

          <!-- Mata -->
          <ellipse cx="92" cy="98" rx="4.5" ry="6"
            fill="#49313e"/>

          <ellipse cx="128" cy="98" rx="4.5" ry="6"
            fill="#49313e"/>

          <!-- Mulut cemberut -->
          <path d="M96 121 Q110 108 124 121"
            fill="none" stroke="#c76a75"
            stroke-width="4" stroke-linecap="round"/>
        `
      }

      <!-- Kilau mata -->
      ${
        isCorrect
        ? `
          <circle cx="94" cy="84" r="2" fill="#fff"/>
          <circle cx="130" cy="84" r="2" fill="#fff"/>
        `
        : `
          <circle cx="93" cy="96" r="1.5" fill="#fff"/>
          <circle cx="129" cy="96" r="1.5" fill="#fff"/>
        `
      }

      <!-- Pipi merona -->
      <ellipse cx="78" cy="107" rx="8" ry="5"
        fill="#ef9ca8" opacity=".65"/>

      <ellipse cx="142" cy="107" rx="8" ry="5"
        fill="#ef9ca8" opacity=".65"/>

      <!-- Hidung mungil -->
      <circle cx="110" cy="102" r="2"
        fill="#e9a98c"/>

      <!-- Hiasan jilbab -->
      <path d="M110 25 L113 32 L120 35
        L113 38 L110 45 L107 38
        L100 35 L107 32Z"
        fill="#f3a7c1"/>

    </svg>
  `;

  const title = document.createElement('div');
  title.className = 'quiz-reaction-title';

  title.textContent = isCorrect
    ? 'HORE! KAMU BENAR!'
    : 'YUK, COBA LAGI!';

  const subtitle = document.createElement('div');
  subtitle.className = 'quiz-reaction-subtitle';

  subtitle.textContent = isCorrect
    ? 'Wah, hebat sekali! Alya ikut senang!'
    : 'Tidak apa-apa, tetap semangat belajar, ya!';

  message.appendChild(character);
  message.appendChild(title);
  message.appendChild(subtitle);

  reaction.appendChild(message);

  const decorations = isCorrect
    ? ['✦', '♡', '✧', '★', '✦', '♡']
    : ['♡', '✧', '…', '♡'];

  decorations.forEach(symbol => {
    const decoration = document.createElement('span');

    decoration.className = 'quiz-decoration';
    decoration.textContent = symbol;

    decoration.style.left = `${10 + Math.random() * 80}%`;
    decoration.style.top = `${20 + Math.random() * 60}%`;

    decoration.style.setProperty(
      '--move-x',
      `${Math.random() * 180 - 90}px`
    );

    decoration.style.setProperty(
      '--move-y',
      `${Math.random() * 180 - 90}px`
    );

    reaction.appendChild(decoration);
  });

  document.body.appendChild(reaction);

  setTimeout(() => {
    reaction.remove();
  }, 2200);
}

// =========================================
// TAMPILKAN KUIS
// =========================================

function showQuiz() {
  stopHomeMusic();
  sceneVideo.pause();

  showOnly(quizSection);

  questionIndex = 0;
  score = 0;

  showQuestion();

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// =========================================
// TAMPILKAN PERTANYAAN
// =========================================

function showQuestion() {
  answered = false;

  quizContainer.hidden = false;
  quizResult.hidden = true;

  const question = questions[questionIndex];

  quizQuestionNumber.textContent =
    `Pertanyaan ${questionIndex + 1} dari ${questions.length}`;

  quizScore.textContent = `${score} Poin`;

  quizProgress.style.width =
    `${(questionIndex + 1) / questions.length * 100}%`;

  quizQuestion.textContent = question.question;

  quizFeedback.textContent = '';
  quizFeedback.className = '';

  quizNext.hidden = true;

  quizNext.textContent =
    questionIndex === questions.length - 1
      ? 'Lihat Hasil →'
      : 'Pertanyaan Berikutnya →';

  quizOptions.innerHTML = '';

  question.options.forEach((option, index) => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'quiz-option';

    const letter = document.createElement('span');
    letter.className = 'option-letter';
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement('span');
    text.textContent = option;

    button.appendChild(letter);
    button.appendChild(text);

    button.addEventListener('click', () => {
      answerQuestion(index, button);
    });

    quizOptions.appendChild(button);
  });
}

// =========================================
// PERIKSA JAWABAN
// =========================================

function answerQuestion(selectedAnswer, selectedButton) {
  if (answered) return;

  answered = true;

  const question = questions[questionIndex];

  const buttons = [
    ...quizOptions.querySelectorAll('button')
  ];

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (selectedAnswer === question.answer) {
    score += 20;

    selectedButton.classList.add('correct');

    quizFeedback.textContent =
      `Hebat! ${question.explanation}`;

    quizFeedback.className = 'correct';

    playQuizSound(true);
    showQuizReaction(true);

  } else {
    selectedButton.classList.add('wrong');

    buttons[question.answer].classList.add('correct');

    quizFeedback.textContent =
      `Belum tepat. ${question.explanation}`;

    quizFeedback.className = 'wrong';

    playQuizSound(false);
    showQuizReaction(false);
  }

  quizScore.textContent = `${score} Poin`;

  quizNext.hidden = false;
}

// =========================================
// PERTANYAAN BERIKUTNYA
// =========================================

function nextQuestion() {
  if (!answered) return;

  questionIndex++;

  if (questionIndex < questions.length) {
    showQuestion();
  } else {
    showQuizResult();
  }
}

// =========================================
// HASIL KUIS
// =========================================

function showQuizResult() {
  quizContainer.hidden = true;
  quizResult.hidden = false;

  if (score === 100) {
    $('resultMessage').textContent =
      'Hebat sekali! Kamu memahami seluruh materi adab dengan sangat baik! 🥳';

  } else if (score >= 60) {
    $('resultMessage').textContent =
      'Bagus! Terus belajar dan biasakan adab baik setiap hari! 🌸';

  } else {
    $('resultMessage').textContent =
      'Jangan menyerah! Kamu bisa mempelajari kembali materi dan mencoba lagi. 💗';
  }

  $('finalScore').textContent = `${score} / 100`;
}

quizNext.addEventListener('click', nextQuestion);

// =========================================
// ULANGI KUIS
// =========================================

$('retryQuiz').addEventListener('click', () => {
  quizCorrectAudio.pause();
  quizWrongAudio.pause();

  quizCorrectAudio.currentTime = 0;
  quizWrongAudio.currentTime = 0;

  questionIndex = 0;
  score = 0;

  showQuestion();
});

// =========================================
// TOMBOL KEMBALI
// =========================================

$('nextEpisodeButton').addEventListener('click', returnToHome);

// =========================================
// HIASAN TAMPILAN KUIS
// =========================================

const quizEffectStyle = document.createElement('style');

quizEffectStyle.textContent = `

  #quizSection {
    position: relative;
    overflow: hidden;
  }

  #quizSection .quiz-option {
    border: 2px solid #f5d6e4;
    border-radius: 17px;
    transition: transform .2s, box-shadow .2s, background .2s;
    cursor: pointer;
  }

  #quizSection .quiz-option:not(:disabled):hover {
    transform: translateY(-3px);
    box-shadow: 0 7px 15px rgba(206, 71, 124, .13);
  }

  #quizSection .quiz-option.correct {
    background: #e3f9e9;
    border-color: #54bd79;
    animation: quizCorrect .45s ease;
  }

  #quizSection .quiz-option.wrong {
    background: #fff0f0;
    border-color: #ed8585;
    animation: quizWrong .35s ease;
  }

  #quizSection .quiz-option:disabled {
    cursor: default;
    opacity: 1;
  }

  #quizSection #quizFeedback.correct {
    color: #25894c;
    background: #e8f9ed;
    border-radius: 14px;
    padding: 12px 15px;
    animation: quizPop .35s ease;
  }

  #quizSection #quizFeedback.wrong {
    color: #c45c68;
    background: #fff0f1;
    border-radius: 14px;
    padding: 12px 15px;
    animation: quizPop .35s ease;
  }

  /* LAYAR REAKSI ALYA */

  .quiz-reaction {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    pointer-events: none;
    background: rgba(73, 49, 62, .12);
    animation: reactionFade 2.2s ease forwards;
  }

  .quiz-reaction-message {
    position: relative;
    z-index: 2;
    width: min(340px, 90%);
    padding: 24px 25px;
    border-radius: 28px;
    text-align: center;
    background: white;
    box-shadow: 0 14px 40px rgba(130, 65, 100, .2);
    animation: reactionBounce .65s ease;
  }

  .reaction-correct .quiz-reaction-message {
    border: 3px solid #ffe19a;
    background: linear-gradient(145deg, #fffdf4, #fff1ce);
    color: #d78b25;
  }

  .reaction-wrong .quiz-reaction-message {
    border: 3px solid #f6c5d9;
    background: linear-gradient(145deg, #fffaff, #ffeaf3);
    color: #ce477c;
  }

  /* KARAKTER ALYA */

  .quiz-alya {
    width: 175px;
    height: 190px;
    margin: 0 auto 8px;
    transform-origin: center bottom;
  }

  .quiz-alya svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .reaction-correct .quiz-alya {
    animation: alyaHappy .65s ease-in-out infinite alternate;
  }

  .reaction-wrong .quiz-alya {
    animation: alyaSad .8s ease-in-out infinite alternate;
  }

  .quiz-reaction-title {
    margin-bottom: 7px;
    font-family: 'Baloo 2', sans-serif;
    font-size: 23px;
    font-weight: 800;
  }

  .quiz-reaction-subtitle {
    font-size: 13px;
    font-weight: 800;
    line-height: 1.6;
  }

  /* HIASAN */

  .quiz-decoration {
    position: absolute;
    z-index: 1;
    color: #ed8eb2;
    font-size: 27px;
    pointer-events: none;
    animation: decorationFly 1.8s ease-out forwards;
  }

  .reaction-correct .quiz-decoration {
    color: #e9b642;
  }

  .reaction-wrong .quiz-decoration {
    color: #e99bb8;
    animation: decorationFloat 1.8s ease-out forwards;
  }

  /* ANIMASI PILIHAN JAWABAN */

  @keyframes quizCorrect {
    0% { transform: scale(1); }
    45% { transform: scale(1.06); }
    100% { transform: scale(1); }
  }

  @keyframes quizWrong {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }

  @keyframes quizPop {
    from { opacity: 0; transform: scale(.9); }
    to { opacity: 1; transform: scale(1); }
  }

  /* ANIMASI ALYA */

  @keyframes alyaHappy {
    from {
      transform: translateY(0) rotate(-3deg) scale(1);
    }
    to {
      transform: translateY(-9px) rotate(3deg) scale(1.04);
    }
  }

  @keyframes alyaSad {
    from {
      transform: translateY(0) rotate(-2deg);
    }
    to {
      transform: translateY(3px) rotate(2deg);
    }
  }

  /* ANIMASI KARTU */

  @keyframes reactionBounce {
    0% {
      transform: scale(.4) rotate(-8deg);
      opacity: 0;
    }
    65% {
      transform: scale(1.08) rotate(2deg);
      opacity: 1;
    }
    100% {
      transform: scale(1) rotate(0);
    }
  }

  @keyframes reactionFade {
    0%, 78% { opacity: 1; }
    100% { opacity: 0; }
  }

  @keyframes decorationFly {
    from {
      transform: translate(0, 0) scale(.5) rotate(0);
      opacity: 1;
    }
    to {
      transform: translate(var(--move-x), var(--move-y))
        scale(1.3) rotate(300deg);
      opacity: 0;
    }
  }

  @keyframes decorationFloat {
    from {
      transform: translate(0, 0) scale(.7);
      opacity: 1;
    }
    to {
      transform: translate(var(--move-x), var(--move-y))
        scale(1.2);
      opacity: 0;
    }
  }

  @media (max-width: 480px) {
    .quiz-reaction-message {
      width: min(310px, 95%);
      padding: 20px 16px;
    }

    .quiz-alya {
      width: 150px;
      height: 165px;
    }

    .quiz-reaction-title {
      font-size: 20px;
    }

    .quiz-reaction-subtitle {
      font-size: 12px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .quiz-alya,
    .quiz-reaction-message,
    .quiz-decoration {
      animation: none !important;
    }
  }

`;

document.head.appendChild(quizEffectStyle);

// =========================================
// KONDISI AWAL
// =========================================

function updateMusicDurationLabel() {
  $('musicDurationValue').textContent =
    `${$('musicDuration').value} menit`;
}

updateMusicButton();
updateMusicDurationLabel();

$('musicVolumeValue').textContent =
  `${$('musicVolume').value}%`;

episodeProgressBar.style.width = '0%';

showOnly(homeScreen);
selectEpisode(1);
updateOverallProgress();
updateHomeQuizButton();
updateVideoTimeline();
updateFullscreenButtons();
