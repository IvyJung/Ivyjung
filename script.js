/* ═══════════════════════════════════════════════════════════
   About Me 슬라이더
   데이터: data.js → ABOUT_SLIDES
═══════════════════════════════════════════════════════════ */
(function () {
  var current = 0;
  var imgEl   = document.getElementById('about-img');
  var dotsEl  = document.getElementById('slide-dots');
  var prevBtn = document.getElementById('slide-prev');
  var nextBtn = document.getElementById('slide-next');

  /* 도트 버튼 생성 */
  ABOUT_SLIDES.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', (i + 1) + '번 슬라이드');
    dot.addEventListener('click', function () { goTo(i); });
    dotsEl.appendChild(dot);
  });

  /* 초기 이미지 렌더 */
  function renderSlide(idx) {
    var slide = ABOUT_SLIDES[idx];
    imgEl.src = slide.image;
    imgEl.alt = slide.imageAlt;
  }

  /* 슬라이드 전환 (이미지만 페이드) */
  function goTo(idx) {
    var next = (idx + ABOUT_SLIDES.length) % ABOUT_SLIDES.length;
    if (next === current) return;

    imgEl.classList.add('slide-fading');

    setTimeout(function () {
      current = next;
      renderSlide(current);

      /* 도트 업데이트 */
      dotsEl.querySelectorAll('.slide-dot').forEach(function (d, i) {
        d.classList.toggle('active', i === current);
      });

      imgEl.classList.remove('slide-fading');
    }, 200);
  }

  prevBtn.addEventListener('click', function () { goTo(current - 1); });
  nextBtn.addEventListener('click', function () { goTo(current + 1); });

  /* 초기 렌더 */
  renderSlide(0);
})();

/* ═══════════════════════════════════════════════════════════
   탭 전환
═══════════════════════════════════════════════════════════ */
document.querySelectorAll('.tab-button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var tab = btn.getAttribute('data-tab');

    document.querySelectorAll('.tab-button').forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');

    document.querySelectorAll('.tab-panel').forEach(function (panel) {
      panel.classList.remove('active');
    });
    var target = document.querySelector('.tab-panel[data-panel="' + tab + '"]');
    if (target) target.classList.add('active');
  });
});

/* ═══════════════════════════════════════════════════════════
   Certifications 렌더링
   데이터: data.js → CERTIFICATIONS
═══════════════════════════════════════════════════════════ */
(function () {
  var container = document.getElementById('certs-container');
  if (!container) return;

  CERTIFICATIONS.forEach(function (cert) {
    var card = document.createElement('div');
    card.className = 'entry-card cert-card';
    card.innerHTML =
      '<div class="cert-row">' +
        '<div class="entry-left">' +
          '<strong class="entry-org">' + cert.name + '</strong>' +
          '<span class="entry-badge">' + cert.issuer + '</span>' +
        '</div>' +
        '<span class="entry-period">' + cert.date + '</span>' +
      '</div>';
    container.appendChild(card);
  });
})();

/* ═══════════════════════════════════════════════════════════
   Core Skills 렌더링 + 진입 시 바 애니메이션 (1회만)
   데이터: data.js → CORE_SKILLS
═══════════════════════════════════════════════════════════ */
(function () {
  var section   = document.getElementById('skills-section');
  var container = document.getElementById('skills-container');
  if (!section || !container) return;

  /* 스킬 아이템 렌더 (초기 width: 0%) */
  CORE_SKILLS.forEach(function (skill) {
    var item = document.createElement('div');
    item.className = 'skill-item';
    item.innerHTML =
      '<div class="skill-label">' +
        '<span>' + skill.name + '</span>' +
        '<span class="skill-score">0</span>' +
      '</div>' +
      '<div class="skill-bar">' +
        '<div class="skill-fill" data-score="' + skill.score + '" style="width:0%"></div>' +
      '</div>';
    container.appendChild(item);
  });

  var animated = false;

  function animateSkills() {
    if (animated) return;
    animated = true;

    container.querySelectorAll('.skill-fill').forEach(function (fill) {
      var score   = parseInt(fill.getAttribute('data-score'), 10);
      var scoreEl = fill.closest('.skill-item').querySelector('.skill-score');
      var dur     = 900; /* ms */

      /* 브라우저에 0% 상태를 먼저 그리게 한 뒤 transition 시작 */
      fill.getBoundingClientRect();
      fill.style.transition = 'width ' + (dur / 1000) + 's cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      fill.style.width = score + '%';

      /* 숫자 카운트업 */
      var startTime = null;
      function countUp(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / dur, 1);
        scoreEl.textContent = Math.round(progress * score);
        if (progress < 1) requestAnimationFrame(countUp);
      }
      requestAnimationFrame(countUp);
    });
  }

  /* IntersectionObserver: 섹션이 30% 이상 보이면 1회 실행 */
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateSkills();
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(section);
  } else {
    animateSkills(); /* 미지원 브라우저 즉시 실행 */
  }
})();

/* ═══════════════════════════════════════════════════════════
   Project 모달
   데이터: data.js → PROJECTS
═══════════════════════════════════════════════════════════ */
var modal    = document.getElementById('proj-modal');
var closeBtn = document.getElementById('modal-close-btn');

function openModal(idx) {
  var p = PROJECTS[idx];
  if (!p) return;

  /* 기본 텍스트 채우기 */
  document.getElementById('modal-category').textContent = p.category;
  document.getElementById('modal-title').textContent    = p.title;
  document.getElementById('modal-period').textContent   = p.period;
  document.getElementById('modal-overview').textContent = p.overview;
  document.getElementById('modal-role').textContent     = p.role;

  var contEl = document.getElementById('modal-contributions');
  contEl.innerHTML = '';
  p.contributions.forEach(function (item) {
    var li = document.createElement('li');
    li.textContent = item;
    contEl.appendChild(li);
  });

  var stackEl = document.getElementById('modal-techstack');
  stackEl.innerHTML = '';
  p.techStack.forEach(function (tech) {
    var span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tech;
    stackEl.appendChild(span);
  });

  var outEl = document.getElementById('modal-outcome');
  outEl.innerHTML = '';
  p.outcome.forEach(function (item) {
    var li = document.createElement('li');
    li.textContent = item;
    outEl.appendChild(li);
  });

  /* Demo Video */
  var videoSection = document.getElementById('modal-video-section');
  var videoEl      = document.getElementById('modal-video');
  var videoSrcEl   = document.getElementById('modal-video-src');
  if (p.videoSrc) {
    videoSrcEl.src = p.videoSrc;
    videoEl.load();
    videoSection.style.display = '';
  } else {
    videoSection.style.display = 'none';
    videoEl.pause();
    videoSrcEl.src = '';
  }

  /* Report Preview (PDF) */
  var pdfSection = document.getElementById('modal-pdf-section');
  var pdfEl      = document.getElementById('modal-pdf');
  if (p.pdfSrc) {
    pdfEl.src = p.pdfSrc;
    pdfSection.style.display = '';
  } else {
    pdfSection.style.display = 'none';
    pdfEl.src = '';
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  /* 영상 정지 & PDF 언로드 */
  var videoEl = document.getElementById('modal-video');
  videoEl.pause();
  document.getElementById('modal-pdf').src = '';

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.proj-card').forEach(function (card) {
  card.addEventListener('click', function () {
    openModal(parseInt(card.getAttribute('data-project'), 10));
  });
});

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', function (e) {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

/* ═══════════════════════════════════════════════════
   스크롤 진입 애니메이션
   .anim 클래스를 가진 요소가 뷰포트에 들어오면 .in 추가
═══════════════════════════════════════════════════ */
(function () {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.anim').forEach(function (el) {
      el.classList.add('in');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.anim').forEach(function (el) {
    observer.observe(el);
  });
})();
