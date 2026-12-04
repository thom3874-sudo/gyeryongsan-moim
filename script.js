/**
 * =========================================================
 * 계룡산 모임 — 채널 링크 설정 (여기만 수정하시면 됩니다!)
 * =========================================================
 * 실제 주소(URL)가 준비되면 아래 따옴표("") 안에 붙여 넣어 주세요.
 * 예: kakao: "https://open.kakao.com/o/gXXXXXXX"
 */
const SITE_CONFIG = {
  channels: {
    kakao: {
      name: "카카오톡 오픈채팅",
      url: "", // ← 실제 카카오톡 오픈채팅 링크를 입력하세요
    },
    youtube: {
      name: "유튜브 채널",
      url: "", // ← 실제 유튜브 채널 주소를 입력하세요
    },
    blog: {
      name: "네이버 블로그",
      url: "https://blog.naver.com/thom9475",
    },
    instagram: {
      name: "인스타그램",
      url: "", // ← 실제 인스타그램 주소를 입력하세요
    },
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initHeroParticles();
  initHeroParallax();
  initMobileMenu();
  initChannelLinks();
  initLightbox();
  initScrollReveal();
});

/* 첫 화면 금빛 아침 빛 입자(파티클) 모션 */
function initHeroParticles() {
  const canvas = document.getElementById("heroParticles");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const count = 34;
  const particles = [];

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width;
    canvas.height = height;
  };

  const createParticle = (randomY = true) => ({
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + 10,
    radius: Math.random() * 2.2 + 0.8,
    speedY: -(Math.random() * 0.35 + 0.15),
    speedX: (Math.random() - 0.5) * 0.25,
    alpha: Math.random() * 0.55 + 0.18,
    phase: Math.random() * Math.PI * 2,
  });

  resize();
  for (let i = 0; i < count; i++) {
    particles.push(createParticle(true));
  }

  window.addEventListener("resize", resize);

  const animate = () => {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.y += p.speedY;
      p.phase += 0.018;
      p.x += p.speedX + Math.sin(p.phase) * 0.18;

      if (p.y < -12 || p.x < -12 || p.x > width + 12) {
        Object.assign(p, createParticle(false));
      }

      const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 1.4);
      const opacity = p.alpha * twinkle;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 224, 178, ${opacity.toFixed(3)})`;
      ctx.shadowColor = "rgba(231, 194, 136, 0.8)";
      ctx.shadowBlur = 8;
      ctx.fill();
    }

    requestAnimationFrame(animate);
  };

  animate();
}

/* 첫 화면 마우스 패럴랙스 (PC 입체 모션) */
function initHeroParallax() {
  const hero = document.getElementById("heroSection");
  const bg = document.getElementById("heroBgImg");
  if (!hero || !bg) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const moveX = (-nx * 18).toFixed(1);
    const moveY = (-ny * 12).toFixed(1);
    bg.style.animation = "none";
    bg.style.transform = `scale(1.09) translate(${moveX}px, ${moveY}px)`;
  });

  hero.addEventListener("mouseleave", () => {
    bg.style.transform = "";
    bg.style.animation = "";
  });
}

/* 상단 스크롤 진행 바 */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  const updateBar = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();
}

/* 모바일 메뉴 토글 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (!toggleBtn || !mobileNav) return;

  const closeMenu = () => {
    mobileNav.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    toggleBtn.setAttribute("aria-expanded", String(isHidden));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* 채널 링크 바인딩 및 미등록 링크 토스트 안내 */
function initChannelLinks() {
  const channelLinks = document.querySelectorAll("[data-channel]");

  Object.entries(SITE_CONFIG.channels).forEach(([key, info]) => {
    const statusBadge = document.querySelector(`[data-status="${key}"]`);
    if (statusBadge && info.url) {
      statusBadge.textContent = "운영 중";
      statusBadge.classList.add("is-live");
    }
  });

  channelLinks.forEach((el) => {
    const key = el.getAttribute("data-channel");
    const info = SITE_CONFIG.channels[key];
    if (!info) return;

    if (info.url) {
      el.setAttribute("href", info.url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(
          `${info.name} 링크 준비 중입니다. (script.js 상단에 주소를 입력해 주세요)`
        );
      });
    }
  });
}

/* 명소 화보 라이트박스 모달 */
function initLightbox() {
  const modal = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const title = document.getElementById("lightboxTitle");
  const desc = document.getElementById("lightboxDesc");
  if (!modal || !img || !title || !desc) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((tile) => {
    tile.addEventListener("click", () => {
      img.src = tile.getAttribute("data-lightbox-src") || "";
      img.alt = tile.getAttribute("data-lightbox-title") || "";
      title.textContent = tile.getAttribute("data-lightbox-title") || "";
      desc.textContent = tile.getAttribute("data-lightbox-desc") || "";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  modal.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* 토스트 알림 표시 */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

/* 스크롤 시 부드러운 페이드인 */
function initScrollReveal() {
  const targets = document.querySelectorAll(".fade-up");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach((el) => observer.observe(el));
}
