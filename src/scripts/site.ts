function initUtilityBar() {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-utility-item]"));
  if (items.length < 2) return;
  let index = 0;
  window.setInterval(() => {
    items[index]?.classList.remove("is-active");
    index = (index + 1) % items.length;
    items[index]?.classList.add("is-active");
  }, 4000);
}

function initNav() {
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const nav = document.querySelector<HTMLElement>("[data-site-nav]");
  if (!toggle || !nav) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

function initModernCarousels() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll<HTMLElement>("[data-modern-carousel]").forEach((root) => {
    const track = root.querySelector<HTMLElement>("[data-modern-carousel-track]");
    const slides = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-modern-carousel-slide]"));
    if (!track || slides.length === 0) return;

    const navPrev = root.querySelector<HTMLButtonElement>("[data-modern-carousel-prev]");
    const navNext = root.querySelector<HTMLButtonElement>("[data-modern-carousel-next]");

    const lightbox = root.querySelector<HTMLElement>("[data-modern-carousel-lightbox]");
    const stage = root.querySelector<HTMLElement>("[data-modern-lightbox-stage]");
    const figure = root.querySelector<HTMLElement>("[data-modern-lightbox-figure]");
    const lightboxImg = root.querySelector<HTMLImageElement>("[data-modern-lightbox-img]");
    const lightboxCounter = root.querySelector<HTMLElement>("[data-modern-lightbox-counter]");
    const closeBtn = root.querySelector<HTMLButtonElement>("[data-modern-lightbox-close]");
    const lightboxPrev = root.querySelector<HTMLButtonElement>("[data-modern-lightbox-prev]");
    const lightboxNext = root.querySelector<HTMLButtonElement>("[data-modern-lightbox-next]");
    const whatsappLink = root.querySelector<HTMLAnchorElement>("[data-modern-lightbox-whatsapp]");
    const whatsappPhone = root.dataset.whatsappPhone || "393934053279";

    const total = slides.length;

    const getStep = () => {
      const styles = getComputedStyle(track);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
      return slides[0].getBoundingClientRect().width + gap;
    };

    if (navPrev || navNext) {
      const updateNavState = () => {
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (navPrev) navPrev.disabled = track.scrollLeft <= 2;
        if (navNext) navNext.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
      };

      let scrollRaf = 0;
      const onScroll = () => {
        scrollRaf = 0;
        updateNavState();
      };

      track.addEventListener(
        "scroll",
        () => {
          if (!scrollRaf) {
            scrollRaf = window.requestAnimationFrame(onScroll);
          }
        },
        { passive: true },
      );

      navPrev?.addEventListener("click", () => {
        track.scrollBy({
          left: -getStep(),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });

      navNext?.addEventListener("click", () => {
        track.scrollBy({
          left: getStep(),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });

      window.addEventListener("resize", updateNavState);
      window.requestAnimationFrame(updateNavState);
    }

    if (!lightbox || !lightboxImg) return;

    let activeIndex = 0;
    let previouslyFocused: HTMLElement | null = null;
    let previousBodyOverflow = "";

    const renderLightbox = (index: number) => {
      activeIndex = ((index % total) + total) % total;
      const slide = slides[activeIndex];
      const src = slide?.dataset.carouselSrc || "";
      const alt = slide?.dataset.carouselAlt || "";

      lightboxImg.src = src;
      lightboxImg.alt = alt;

      if (lightboxCounter) {
        lightboxCounter.textContent = `${activeIndex + 1} / ${total}`;
      }
      if (whatsappLink) {
        const text = `Ciao Sabrina, vorrei informazioni su: ${alt}`;
        whatsappLink.href = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(text)}`;
      }
    };

    const openLightbox = (index: number) => {
      previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      renderLightbox(index);
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      lightbox.hidden = false;
      window.requestAnimationFrame(() => {
        lightbox.classList.add("is-open");
      });
      closeBtn?.focus({ preventScroll: true });
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;
      lightbox.classList.remove("is-open");
      lightbox.hidden = true;
      document.body.style.overflow = previousBodyOverflow;
      previouslyFocused?.focus({ preventScroll: true });
      previouslyFocused = null;
    };

    slides.forEach((slide, index) => {
      slide.addEventListener("click", () => openLightbox(index));
    });

    closeBtn?.addEventListener("click", closeLightbox);
    lightboxPrev?.addEventListener("click", () => renderLightbox(activeIndex - 1));
    lightboxNext?.addEventListener("click", () => renderLightbox(activeIndex + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target === stage || event.target === figure) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        renderLightbox(activeIndex - 1);
      } else if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        renderLightbox(activeIndex + 1);
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        const touch = event.changedTouches[0];
        if (!touch) return;
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
      },
      { passive: true },
    );

    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (total <= 1) return;
        const touch = event.changedTouches[0];
        if (!touch) return;
        const dx = touch.clientX - touchStartX;
        const dy = touch.clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          renderLightbox(activeIndex + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true },
    );
  });
}

function initCarousel() {
  const root = document.querySelector<HTMLElement>("[data-carousel]");
  const track = document.querySelector<HTMLElement>("[data-carousel-track]");
  if (!root || !track) return;

  const prev = document.querySelector<HTMLButtonElement>("[data-carousel-prev]");
  const next = document.querySelector<HTMLButtonElement>("[data-carousel-next]");
  const dotsRoot = document.querySelector<HTMLElement>("[data-carousel-dots]");
  const single = root.dataset.carouselMode === "single";
  const total = track.children.length;
  let index = 0;

  const getStep = () => {
    const card = track.querySelector<HTMLElement>(".testimonial-card");
    if (!card) return root.clientWidth;
    const styles = getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const getMaxIndex = () => {
    if (single) return Math.max(0, total - 1);
    const card = track.querySelector<HTMLElement>(".testimonial-card");
    if (!card) return 0;
    const visible = Math.max(1, Math.round(root.clientWidth / card.getBoundingClientRect().width));
    return Math.max(0, total - visible);
  };

  const renderDots = () => {
    if (!dotsRoot) return;
    dotsRoot.innerHTML = "";
    const max = getMaxIndex();
    for (let i = 0; i <= max; i += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", `Vai alla recensione ${i + 1}`);
      button.classList.toggle("is-active", i === index);
      button.addEventListener("click", () => {
        index = i;
        render();
      });
      dotsRoot.appendChild(button);
    }
  };

  const render = () => {
    index = Math.min(Math.max(0, index), getMaxIndex());
    track.style.transform = `translateX(-${index * getStep()}px)`;
    renderDots();
  };

  prev?.addEventListener("click", () => {
    index = index <= 0 ? getMaxIndex() : index - 1;
    render();
  });

  next?.addEventListener("click", () => {
    index = index >= getMaxIndex() ? 0 : index + 1;
    render();
  });

  window.addEventListener("resize", render);
  render();

  if (single && total > 1) {
    window.setInterval(() => {
      index = index >= getMaxIndex() ? 0 : index + 1;
      render();
    }, 6000);
  }
}

function initCookieBanner() {
  const banner = document.querySelector<HTMLElement>("[data-cookie-banner]");
  if (!banner) return;
  const storageKey = "amodotuo-cookie-consent";
  if (localStorage.getItem(storageKey)) return;

  banner.hidden = false;
  const categories = banner.querySelector<HTMLElement>("[data-cookie-categories]");
  const save = banner.querySelector<HTMLElement>("[data-cookie-choice='save']");

  banner.querySelector("[data-cookie-preferences]")?.addEventListener("click", () => {
    if (categories) categories.hidden = !categories.hidden;
    if (save) save.hidden = !save.hidden;
  });

  banner.querySelectorAll<HTMLElement>("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.dataset.cookieChoice;
      const accepted =
        choice === "accept"
          ? ["preferences", "statistics", "marketing"]
          : choice === "save"
            ? Array.from(banner.querySelectorAll<HTMLInputElement>("input:checked")).map((input) => input.name)
            : [];
      localStorage.setItem(storageKey, JSON.stringify({ functional: true, accepted }));
      banner.hidden = true;
    });
  });
}

function initLookbookGallery() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll<HTMLElement>("[data-lookbook-gallery]").forEach((root) => {
    const track = root.querySelector<HTMLElement>("[data-gallery-track]");
    const cards = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-gallery-item]"));
    if (!track || cards.length === 0) return;

    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-gallery-dot]"));
    const mobileCounter = root.querySelector<HTMLElement>("[data-gallery-mobile-counter]");
    const lightbox = root.querySelector<HTMLElement>("[data-gallery-lightbox]");
    const stage = root.querySelector<HTMLElement>("[data-lightbox-stage]");
    const figure = root.querySelector<HTMLElement>("[data-lightbox-figure]");
    const lightboxImg = root.querySelector<HTMLImageElement>("[data-lightbox-img]");
    const lightboxCounter = root.querySelector<HTMLElement>("[data-lightbox-counter]");
    const closeBtn = root.querySelector<HTMLButtonElement>("[data-lightbox-close]");
    const prevBtn = root.querySelector<HTMLButtonElement>("[data-lightbox-prev]");
    const nextBtn = root.querySelector<HTMLButtonElement>("[data-lightbox-next]");
    const whatsappLink = root.querySelector<HTMLAnchorElement>("[data-lightbox-whatsapp]");
    const whatsappPhone = root.dataset.whatsappPhone || "393934053279";

    const total = cards.length;
    let mobileIndex = 0;

    const setMobileActive = (index: number) => {
      const clamped = Math.min(Math.max(0, index), total - 1);
      mobileIndex = clamped;
      dots.forEach((dot, i) => {
        const active = i === clamped;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
      if (mobileCounter) {
        mobileCounter.textContent = `${clamped + 1} / ${total}`;
      }
    };

    const getTrackPaddingLeft = () => Number.parseFloat(getComputedStyle(track).paddingLeft) || 0;

    let scrollRaf = 0;
    const syncFromScroll = () => {
      scrollRaf = 0;
      if (track.scrollWidth <= track.clientWidth + 2) return;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) {
        if (mobileIndex !== total - 1) setMobileActive(total - 1);
        return;
      }
      const paddingLeft = getTrackPaddingLeft();
      let closest = 0;
      let minDistance = Number.POSITIVE_INFINITY;
      cards.forEach((card, i) => {
        const distance = Math.abs(card.offsetLeft - paddingLeft - track.scrollLeft);
        if (distance < minDistance) {
          minDistance = distance;
          closest = i;
        }
      });
      if (closest !== mobileIndex) {
        setMobileActive(closest);
      }
    };

    track.addEventListener(
      "scroll",
      () => {
        if (!scrollRaf) {
          scrollRaf = window.requestAnimationFrame(syncFromScroll);
        }
      },
      { passive: true },
    );

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        const targetCard = cards[index];
        if (!targetCard) return;
        const left = targetCard.offsetLeft - getTrackPaddingLeft();
        track.scrollTo({
          left,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        setMobileActive(index);
      });
    });

    if (!lightbox || !lightboxImg) return;

    let activeIndex = 0;
    let previouslyFocused: HTMLElement | null = null;
    let previousBodyOverflow = "";

    const renderLightbox = (index: number) => {
      activeIndex = ((index % total) + total) % total;
      const card = cards[activeIndex];
      const fullSrc = card?.dataset.galleryFull || "";
      const alt = card?.dataset.galleryAlt || "";

      lightboxImg.src = fullSrc;
      lightboxImg.alt = alt;

      if (lightboxCounter) {
        lightboxCounter.textContent = `${activeIndex + 1} / ${total}`;
      }
      if (whatsappLink) {
        const text = `Ciao Sabrina, vorrei informazioni su: ${alt}`;
        whatsappLink.href = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(text)}`;
      }
    };

    const openLightbox = (index: number) => {
      previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      renderLightbox(index);
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      lightbox.hidden = false;
      window.requestAnimationFrame(() => {
        lightbox.classList.add("is-open");
      });
      closeBtn?.focus({ preventScroll: true });
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;
      lightbox.classList.remove("is-open");
      lightbox.hidden = true;
      document.body.style.overflow = previousBodyOverflow;
      previouslyFocused?.focus({ preventScroll: true });
      previouslyFocused = null;
    };

    cards.forEach((card, index) => {
      card.addEventListener("click", () => openLightbox(index));
    });

    closeBtn?.addEventListener("click", closeLightbox);
    prevBtn?.addEventListener("click", () => renderLightbox(activeIndex - 1));
    nextBtn?.addEventListener("click", () => renderLightbox(activeIndex + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target === stage || event.target === figure) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        renderLightbox(activeIndex - 1);
      } else if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        renderLightbox(activeIndex + 1);
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        const touch = event.changedTouches[0];
        if (!touch) return;
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
      },
      { passive: true },
    );

    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (total <= 1) return;
        const touch = event.changedTouches[0];
        if (!touch) return;
        const dx = touch.clientX - touchStartX;
        const dy = touch.clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          renderLightbox(activeIndex + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true },
    );
  });
}

function initForms() {
  document.querySelectorAll<HTMLFormElement>("[data-local-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector<HTMLElement>("[data-form-status]");
      const message = form.dataset.success || "Invio completato.";
      if (status) {
        status.textContent = message;
        status.classList.add("is-visible");
      }
      form.reset();
    });
  });
}

initUtilityBar();
initNav();
initModernCarousels();
initCarousel();
initLookbookGallery();
initCookieBanner();
initForms();
