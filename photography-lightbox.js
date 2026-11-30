/**
 * Brig Media — Shared Fullscreen Photography Lightbox
 * Supports shared-element open/close animation, keyboard navigation,
 * Escape, backdrop click, mobile swipe gestures, scroll lock, and focus restoration.
 */
(function (global) {
  "use strict";

  function createLightbox() {
    let overlay = document.getElementById("brig-photo-lightbox");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "brig-photo-lightbox";
      overlay.className = "photo-lb";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Fullscreen photograph viewer");
      overlay.setAttribute("aria-hidden", "true");
      overlay.innerHTML = `
        <div class="photo-lb__backdrop" data-lb-close></div>
        <div class="photo-lb__topbar">
          <div class="photo-lb__counter" aria-live="polite"><span data-lb-idx>01</span> / <span data-lb-total>04</span></div>
          <button type="button" class="photo-lb__close" aria-label="Close photograph viewer" data-lb-close>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/>
            </svg>
          </button>
        </div>
        <button type="button" class="photo-lb__nav photo-lb__nav--prev" aria-label="Previous photograph">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M12.5 4.5L7 10l5.5 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/>
          </svg>
        </button>
        <div class="photo-lb__stage" data-lb-close>
          <div class="photo-lb__frame">
            <img class="photo-lb__img" alt="" decoding="async" />
          </div>
        </div>
        <button type="button" class="photo-lb__nav photo-lb__nav--next" aria-label="Next photograph">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7.5 4.5L13 10l-5.5 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/>
          </svg>
        </button>
        <div class="photo-lb__meta">
          <div class="photo-lb__title" data-lb-title></div>
          <div class="photo-lb__caption" data-lb-caption></div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const frame = overlay.querySelector(".photo-lb__frame");
    const imgEl = overlay.querySelector(".photo-lb__img");
    const idxEl = overlay.querySelector("[data-lb-idx]");
    const totalEl = overlay.querySelector("[data-lb-total]");
    const titleEl = overlay.querySelector("[data-lb-title]");
    const captionEl = overlay.querySelector("[data-lb-caption]");
    const metaEl = overlay.querySelector(".photo-lb__meta");
    const closeBtn = overlay.querySelector(".photo-lb__close");
    const prevBtn = overlay.querySelector(".photo-lb__nav--prev");
    const nextBtn = overlay.querySelector(".photo-lb__nav--next");

    let items = [];
    let current = 0;
    let isOpen = false;
    let triggerEl = null;
    let prevOverflow = "";
    let touchStartX = 0;
    let touchStartY = 0;

    const reduceMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function pad2(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function computeTargetBox(photo) {
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const padX = vw < 768 ? 28 : 136;
      const padY = vw < 768 ? 110 : 104;
      const maxW = Math.max(240, vw - padX);
      const maxH = Math.max(200, vh - padY);
      const ratio = (photo.width || 1600) / (photo.height || 1000);
      let w = maxW;
      let h = w / ratio;
      if (h > maxH) {
        h = maxH;
        w = h * ratio;
      }
      return {
        left: (vw - w) / 2,
        top: (vh - h) / 2,
        width: w,
        height: h
      };
    }

    function updatePhoto(animateFromEl) {
      const photo = items[current];
      if (!photo) return;
      idxEl.textContent = pad2(current + 1);
      totalEl.textContent = pad2(items.length);
      imgEl.src = photo.src;
      imgEl.alt = photo.alt || "";
      if (titleEl) titleEl.textContent = "";
      if (captionEl) captionEl.textContent = "";
      if (metaEl) metaEl.hidden = true;
      prevBtn.style.display = items.length > 1 ? "" : "none";
      nextBtn.style.display = items.length > 1 ? "" : "none";

      const box = computeTargetBox(photo);
      frame.style.width = `${box.width}px`;
      frame.style.height = `${box.height}px`;

      if (animateFromEl && !reduceMotion()) {
        const sr = animateFromEl.getBoundingClientRect();
        if (sr.width > 10 && sr.height > 10) {
          const dx = (sr.left + sr.width / 2) - (box.left + box.width / 2);
          const dy = (sr.top + sr.height / 2) - (box.top + box.height / 2);
          const sx = sr.width / box.width;
          const sy = sr.height / box.height;
          frame.style.transition = "none";
          frame.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
          frame.getBoundingClientRect();
          frame.style.transition = "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease";
          frame.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
          return;
        }
      }
      frame.style.transition = "transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease";
      frame.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
    }

    function open(list, startIndex, sourceEl) {
      if (!Array.isArray(list) || !list.length) return;
      items = list;
      current = Math.max(0, Math.min(startIndex || 0, list.length - 1));
      triggerEl = sourceEl || document.activeElement;
      isOpen = true;

      prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");

      const sourceImg = sourceEl ? (sourceEl.querySelector("img") || sourceEl) : null;
      updatePhoto(sourceImg);
      requestAnimationFrame(() => {
        if (closeBtn) closeBtn.focus({ preventScroll: true });
      });
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      const sourceImg = triggerEl && document.contains(triggerEl)
        ? (triggerEl.querySelector("img") || triggerEl)
        : null;

      if (sourceImg && !reduceMotion()) {
        const photo = items[current];
        const box = computeTargetBox(photo || { width: 1600, height: 1000 });
        const sr = sourceImg.getBoundingClientRect();
        if (sr.width > 10 && sr.height > 10 && sr.bottom > 0 && sr.top < window.innerHeight) {
          const dx = (sr.left + sr.width / 2) - (box.left + box.width / 2);
          const dy = (sr.top + sr.height / 2) - (box.top + box.height / 2);
          const sx = sr.width / box.width;
          const sy = sr.height / box.height;
          frame.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease";
          frame.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
        }
      }

      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.documentElement.style.overflow = prevOverflow;
      if (triggerEl && typeof triggerEl.focus === "function") {
        triggerEl.focus({ preventScroll: true });
      }
      triggerEl = null;
    }

    function step(delta) {
      if (!isOpen || items.length <= 1) return;
      current = (current + delta + items.length) % items.length;
      updatePhoto(null);
    }

    overlay.addEventListener("click", (e) => {
      if (e.target.closest(".photo-lb__nav--prev")) {
        e.stopPropagation();
        step(-1);
        return;
      }
      if (e.target.closest(".photo-lb__nav--next")) {
        e.stopPropagation();
        step(1);
        return;
      }
      if (e.target.closest(".photo-lb__frame") && !e.target.closest("[data-lb-close]")) {
        return;
      }
      if (e.target.closest("[data-lb-close]") || e.target === overlay) {
        close();
      }
    });

    overlay.addEventListener("touchstart", (e) => {
      if (!isOpen || !e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    overlay.addEventListener("touchend", (e) => {
      if (!isOpen || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        step(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    window.addEventListener("keydown", (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      }
    });

    window.addEventListener("resize", () => {
      if (isOpen) updatePhoto(null);
    }, { passive: true });

    return { open, close };
  }

  let instance = null;
  global.BrigPhotoLightbox = {
    open: function (list, startIndex, sourceEl) {
      if (!instance) instance = createLightbox();
      instance.open(list, startIndex, sourceEl);
    },
    close: function () {
      if (instance) instance.close();
    }
  };
})(window);
