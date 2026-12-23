/**
 * 🍃 栖白 (Theme Seihaku) - 核心交互协调器 (Main Coordinator)
 * 功能：阅读进度条、打字机胶囊、文稿微光点亮、全局 Toast、图片防损、平滑回顶
 */

document.addEventListener("DOMContentLoaded", function () {
  /* ----------------------------------------------------------------------------
     1. 阅读进度条 (Reading Progress Bar - GPU Compositor with JS Fallback)
     ---------------------------------------------------------------------------- */
  const progressBar = document.getElementById("reading-progress");
  if (progressBar) {
    // 现代浏览器支持 CSS Scroll-Driven Animations 直接在合成器线程驱动，无需在主线程运行 scroll 监听
    const supportsScrollTimeline = window.CSS && CSS.supports && CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
    if (!supportsScrollTimeline) {
      window.addEventListener("scroll", function () {
        const winHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const totalScroll = docHeight - winHeight;
        if (totalScroll > 0) {
          const percent = Math.min(100, Math.max(0, (scrollTop / totalScroll) * 100));
          progressBar.style.width = percent + "%";
        }
      }, { passive: true });
    }
  }

  /* ----------------------------------------------------------------------------
     2. 首页首屏动态词汇轮换与多平面 2.5D 视差引擎 (PJAX 安全重建)
     ---------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let heroBadgeInterval = null;
  let heroScrollHandler = null;
  let heroIO = null;
  let heroParallaxRaf = null;
  let heroAbort = null;

  function initSeihakuHero() {
    if (heroBadgeInterval) {
      clearInterval(heroBadgeInterval);
      heroBadgeInterval = null;
    }
    if (heroScrollHandler) {
      window.removeEventListener("scroll", heroScrollHandler);
      heroScrollHandler = null;
    }
    if (heroIO) {
      heroIO.disconnect();
      heroIO = null;
    }
    if (heroParallaxRaf) {
      cancelAnimationFrame(heroParallaxRaf);
      heroParallaxRaf = null;
    }
    if (heroAbort) {
      heroAbort.abort();
      heroAbort = null;
    }

    const badgeElem = document.getElementById("typewriter-badge-text");
    if (badgeElem && !prefersReducedMotion) {
      const words = (window.__SEIHAKU_WORDS && window.__SEIHAKU_WORDS.length)
        ? window.__SEIHAKU_WORDS
        : ["Design", "Code", "Writing", "Life"];

      if (words.length > 1) {
        const pauseDelay = window.__SEIHAKU_BADGE_DELAY || 2400;
        let wordIdx = 0;

        heroBadgeInterval = setInterval(function () {
          if (!document.body.contains(badgeElem)) {
            clearInterval(heroBadgeInterval);
            heroBadgeInterval = null;
            return;
          }
          badgeElem.classList.add("is-switching");
          setTimeout(function () {
            wordIdx = (wordIdx + 1) % words.length;
            badgeElem.textContent = words[wordIdx];
            badgeElem.classList.remove("is-switching");
          }, 180);
        }, pauseDelay);
      }
    }

    const heroRoot = document.getElementById("seihaku-hero-parallax");
    const heroCfg = (window.__SEIHAKU_FEATURES__ && window.__SEIHAKU_FEATURES__.hero) || {};
    const parallaxOn = heroRoot && heroRoot.getAttribute("data-parallax") !== "false" && heroCfg.parallax !== false;
    const parallaxLayers = heroRoot ? Array.from(heroRoot.querySelectorAll(".seihaku-parallax-layer")) : [];

    if (heroRoot && parallaxLayers.length && parallaxOn && !prefersReducedMotion) {
      const intensity = (typeof heroCfg.parallax_intensity === "number") ? heroCfg.parallax_intensity : 1.0;
      const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
      const supportAbort = typeof AbortController !== "undefined";
      if (supportAbort) heroAbort = new AbortController();
      let targetX = 0;
      let targetY = 0;
      let curX = 0;
      let curY = 0;
      let curScrollY = window.scrollY || 0;
      let isHeroVisible = true;

      function applyLayerTransforms() {
        const heroHeight = heroRoot.offsetHeight || 720;
        const clampedScroll = Math.min(Math.max(curScrollY, 0), heroHeight * 1.25);
        const scrollProgress = Math.min(1, Math.max(0, clampedScroll / Math.max(1, heroHeight)));

        parallaxLayers.forEach(function (layer) {
          const dx = parseFloat(layer.getAttribute("data-depth-x") || "0") * intensity;
          const dy = parseFloat(layer.getAttribute("data-depth-y") || "0") * intensity;
          const sy = parseFloat(layer.getAttribute("data-scroll-y") || "0") * intensity;
          let px = curX * dx;
          let py = curY * dy + clampedScroll * sy;

          // 非对称边限钳制：防止边缘锚定素材向内移动超过 overscan 而露边
          const maxPx = layer.getAttribute("data-max-px");
          const minPx = layer.getAttribute("data-min-px");
          const maxPy = layer.getAttribute("data-max-py");
          const minPy = layer.getAttribute("data-min-py");
          if (maxPx !== null) px = Math.min(px, parseFloat(maxPx));
          if (minPx !== null) px = Math.max(px, parseFloat(minPx));
          if (maxPy !== null) py = Math.min(py, parseFloat(maxPy));
          if (minPy !== null) py = Math.max(py, parseFloat(minPy));

          layer.style.setProperty("--px", px.toFixed(2) + "px");
          layer.style.setProperty("--py", py.toFixed(2) + "px");
          if (layer.getAttribute("data-scroll-fade") === "true") {
            const fadeOpacity = Math.max(0, 1 - scrollProgress * 1.15);
            layer.style.setProperty("--layer-opacity", fadeOpacity.toFixed(3));
          }
        });
      }

      function stepParallax() {
        if (!isHeroVisible || document.hidden) {
          heroParallaxRaf = null;
          return;
        }
        curX += (targetX - curX) * 0.08;
        curY += (targetY - curY) * 0.08;
        curScrollY = window.scrollY || window.pageYOffset || 0;
        applyLayerTransforms();

        if (Math.abs(targetX - curX) > 0.001 || Math.abs(targetY - curY) > 0.001) {
          heroParallaxRaf = requestAnimationFrame(stepParallax);
        } else {
          heroParallaxRaf = null;
        }
      }

      function requestParallaxTick() {
        if (!heroParallaxRaf && isHeroVisible && !document.hidden) {
          heroParallaxRaf = requestAnimationFrame(stepParallax);
        }
      }

      if (isFinePointer) {
        const pointerOpts = supportAbort ? { passive: true, signal: heroAbort.signal } : { passive: true };
        const leaveOpts = supportAbort ? { signal: heroAbort.signal } : undefined;
        heroRoot.addEventListener("pointermove", function (e) {
          const rect = heroRoot.getBoundingClientRect();
          targetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          targetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
          requestParallaxTick();
        }, pointerOpts);

        heroRoot.addEventListener("pointerleave", function () {
          targetX = 0;
          targetY = 0;
          requestParallaxTick();
        }, leaveOpts);
      }

      heroScrollHandler = function () {
        curScrollY = window.scrollY || window.pageYOffset || 0;
        if (isHeroVisible) applyLayerTransforms();
      };
      window.addEventListener("scroll", heroScrollHandler, { passive: true });

      if ("IntersectionObserver" in window) {
        heroIO = new IntersectionObserver(function (entries) {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible) {
            curScrollY = window.scrollY || 0;
            applyLayerTransforms();
          }
        }, { threshold: 0.01 });
        heroIO.observe(heroRoot);
      }

      applyLayerTransforms();
    }
  }
  initSeihakuHero();
  window.initSeihakuHero = initSeihakuHero;

  /* ----------------------------------------------------------------------------
     2c. 顶栏通透与影院沉浸状态机 (Hero Chrome State Sync)
     ---------------------------------------------------------------------------- */
  function syncHeaderState() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const hasHero = !!document.getElementById("seihaku-hero-parallax");
    const headerCfg = (window.__SEIHAKU_FEATURES__ && window.__SEIHAKU_FEATURES__.header) || {};
    const heroTransparent = header.getAttribute("data-hero-transparent") !== "false" && headerCfg.hero_transparent !== false;
    const cinemaHide = header.getAttribute("data-cinema-hide") === "true" || headerCfg.cinema_hide_on_hero === true;
    const atTop = (window.scrollY || window.pageYOffset || 0) <= 48;

    if (hasHero && atTop && heroTransparent) {
      header.classList.add("is-over-hero");
    } else {
      header.classList.remove("is-over-hero");
    }

    if (hasHero && atTop && cinemaHide) {
      header.classList.add("is-cinema-hidden");
      header.setAttribute("inert", "");
    } else {
      header.classList.remove("is-cinema-hidden");
      header.removeAttribute("inert");
    }
  }
  window.addEventListener("scroll", syncHeaderState, { passive: true });
  syncHeaderState();
  window.initSeihakuHeaderState = syncHeaderState;

  /* ----------------------------------------------------------------------------
     2d. 全站内容渐入动效与文章头图轻柔视差 (Scroll Reveal & Post Cover Parallax)
     ---------------------------------------------------------------------------- */
  let revealObserver = null;
  function initSeihakuScrollReveal() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    const revealEnabled = !window.__SEIHAKU_FEATURES__ || window.__SEIHAKU_FEATURES__.scroll_reveal !== false;
    const targets = document.querySelectorAll("[data-reveal], .seihaku-reveal");
    if (!targets.length) return;

    if (!revealEnabled || prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-revealed"); });
      return;
    }

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -28px 0px" });

    targets.forEach(function (el) {
      if (!el.classList.contains("is-revealed")) {
        revealObserver.observe(el);
      }
    });
  }
  initSeihakuScrollReveal();
  window.initSeihakuScrollReveal = initSeihakuScrollReveal;

  let postParallaxHandler = null;
  function initSeihakuPostParallax() {
    if (postParallaxHandler) {
      window.removeEventListener("scroll", postParallaxHandler);
      postParallaxHandler = null;
    }
    const postCfg = (window.__SEIHAKU_FEATURES__ && window.__SEIHAKU_FEATURES__.post) || {};
    const coverWrap = document.querySelector(".post-cover-wrapper.has-cover-parallax");
    const coverImg = coverWrap ? coverWrap.querySelector(".post-cover-image") : null;
    if (!coverWrap || !coverImg || postCfg.cover_parallax === false || prefersReducedMotion) return;

    let ticking = false;
    function updatePostCover() {
      ticking = false;
      const rect = coverWrap.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shift = (progress - 0.5) * 28;
      coverImg.style.transform = "scale(1.06) translate3d(0, " + shift.toFixed(1) + "px, 0)";
    }

    postParallaxHandler = function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updatePostCover);
      }
    };
    window.addEventListener("scroll", postParallaxHandler, { passive: true });
    updatePostCover();
  }
  initSeihakuPostParallax();
  window.initSeihakuPostParallax = initSeihakuPostParallax;

  /* ----------------------------------------------------------------------------
     3. 全局轻量浮动 Toast 提示 (移动端安全适配)
     ---------------------------------------------------------------------------- */
  function showToast(msg) {
    let toast = document.getElementById("seihaku-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "seihaku-toast";
      toast.className = "seihaku-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    const isMobile = window.innerWidth <= 768;
    const bottomPos = isMobile
      ? "calc(84px + env(safe-area-inset-bottom, 0px))"
      : "32px";
    toast.style.cssText =
      "position: fixed; bottom: " + bottomPos + "; left: 50%; transform: translateX(-50%) translateY(20px); background: rgba(22, 21, 20, 0.92); color: #fff; border: 0.5px solid rgba(255,255,255,0.18); border-radius: 999px; padding: 8px 18px; font-size: 0.82rem; backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); z-index: 9999; box-shadow: 0 8px 30px rgba(0,0,0,0.4); opacity: 0; pointer-events: none; transition: opacity 0.28s cubic-bezier(0.16,1,0.3,1), transform 0.28s cubic-bezier(0.16,1,0.3,1);";
    toast.textContent = msg;
    void toast.offsetHeight;
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(toast.__timer);
    toast.__timer = setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
    }, 2200);
  }
  window.showSeihakuToast = showToast;

  /* ----------------------------------------------------------------------------
     4. 复制分享链接、复制邮箱与赞赏弹窗
     ---------------------------------------------------------------------------- */
  function getI18nText(key, fallback) {
    const dict = window.__SEIHAKU_I18N__ || {};
    return dict[key] || fallback || '';
  }

  function copyTextFallback(text) {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return copyTextFallback(text);
      });
    }
    return Promise.resolve(copyTextFallback(text));
  }

  function copyShareLink(btn) {
    function executeClipboardCopy() {
      writeClipboard(window.location.href).then(function (ok) {
        const msg = ok
          ? (getI18nText("shareCopied", "") || getI18nText("copied", "Link copied"))
          : getI18nText("copyFail", "Copy failed");
        showToast(msg);
        if (ok && btn) {
          btn.style.color = "#22c55e";
          setTimeout(() => { btn.style.color = ""; }, 2000);
        }
      });
    }

    // 移动端优先调用系统级原生 Web Share API，若用户取消或不支持则平滑回退至剪贴板复制
    if (navigator.share && window.innerWidth <= 768) {
      navigator.share({
        title: document.title,
        text: (window.__SEIHAKU_I18N__ && window.__SEIHAKU_I18N__.shareDesc) || document.title,
        url: window.location.href
      }).then(function () {
        if (btn) {
          btn.style.color = "#22c55e";
          setTimeout(() => { btn.style.color = ""; }, 2000);
        }
      }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        executeClipboardCopy();
      });
      return;
    }

    executeClipboardCopy();
  }

  function copyAuthorEmail(btn) {
    const email = btn.dataset.email;
    if (!email) return;
    writeClipboard(email).then(function (ok) {
      const copiedLabel = ok
        ? getI18nText("emailCopied", "Copied")
        : getI18nText("copyFail", "Copy failed");
      showToast(copiedLabel + ": " + email);
      if (!ok) return;
      const span = btn.querySelector("span");
      const orig = span ? span.textContent : "";
      if (span) span.textContent = copiedLabel;
      btn.classList.add("copied");
      setTimeout(() => {
        if (span) span.textContent = orig;
        btn.classList.remove("copied");
      }, 2000);
    });
  }

  /* ----------------------------------------------------------------------------
     友链一键复制本站预设信息 (Copy Site Info Preset)
     ---------------------------------------------------------------------------- */
  function copySiteInfo(btn) {
    let text = btn ? btn.getAttribute("data-site-info") : null;
    if (!text) {
      const preset = document.querySelector(".site-info-preset");
      if (preset) {
        text = preset.innerText.trim();
      }
    }
    if (!text) return;

    writeClipboard(text).then(function (ok) {
      if (!ok) {
        showToast(getI18nText("copyFail", "Copy failed"));
        return;
      }
      showToast(getI18nText("siteInfoCopied", "Copied"));
      if (btn) {
        const span = btn.querySelector("span");
        const orig = span ? span.textContent : "";
        if (span) span.textContent = getI18nText("copyOk", "Copied ✓");
        btn.classList.add("copied");
        setTimeout(() => {
          if (span) span.textContent = orig;
          btn.classList.remove("copied");
        }, 2000);
      }
    });
  }
  window.copySiteInfo = copySiteInfo;

  function toggleRewardModal() {
    const postRewardModal = document.getElementById("post-reward-modal");
    if (postRewardModal) {
      const isHidden = postRewardModal.style.display === "none" || !postRewardModal.style.display;
      postRewardModal.style.display = isHidden ? "block" : "none";
    }
  }

  /* ----------------------------------------------------------------------------
     5. 赞赏落樱动效
     ---------------------------------------------------------------------------- */
  function spawnPetals(x, y) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < 8; i++) {
      const petal = document.createElement("span");
      petal.textContent = "🌸";
      petal.style.position = "fixed";
      petal.style.left = x + "px";
      petal.style.top = y + "px";
      petal.style.pointerEvents = "none";
      petal.style.fontSize = (Math.random() * 8 + 14) + "px";
      petal.style.zIndex = "99999";
      petal.style.transition = "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)";
      document.body.appendChild(petal);

      const angle = (Math.PI * 2 / 8) * i + (Math.random() - 0.5) * 0.5;
      const dist = Math.random() * 50 + 40;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 25;

      requestAnimationFrame(function () {
        petal.style.transform = `translate(${tx}px, ${ty}px) rotate(${Math.random() * 360}deg) scale(0)`;
        petal.style.opacity = "0";
      });

      setTimeout(function () {
        if (petal.parentNode) petal.parentNode.removeChild(petal);
      }, 950);
    }
  }

  /* ----------------------------------------------------------------------------
     6. 纯静态文稿微光点亮与本地持久化 (PJAX 状态自动同步)
     ---------------------------------------------------------------------------- */
  function getPostLikedState() {
    try {
      return localStorage.getItem("seihaku_liked_" + window.location.pathname) === "true";
    } catch (e) {
      return false;
    }
  }

  function syncLikeState() {
    const isLiked = getPostLikedState();
    const likeBtns = document.querySelectorAll(
      ".post-like-btn, #post-like-btn, #toc-like-btn, .like-btn-trigger"
    );

    likeBtns.forEach(function (btn) {
      if (btn.id === "post-reward-btn" || btn.closest("#post-reward-btn")) return;

      if (isLiked) {
        btn.classList.add("liked");
        const icon = btn.querySelector(".heart-icon, i");
        if (icon) {
          icon.className = "fas fa-heart heart-icon";
          icon.style.color = "#f43f5e";
        }
        const textSpan = btn.querySelector(".like-btn-text, span:not(.font-mono)");
        if (textSpan && !btn.classList.contains("toc-icon-btn")) {
          textSpan.textContent = getI18nText("liked", "Liked");
        }
        if (btn.classList.contains("toc-icon-btn")) {
          btn.style.color = "#f43f5e";
          btn.setAttribute("title", getI18nText("liked", "Liked"));
        }
      } else {
        btn.classList.remove("liked");
        const icon = btn.querySelector(".heart-icon, i");
        if (icon) {
          icon.className = "far fa-heart heart-icon";
          icon.style.color = "";
        }
        const textSpan = btn.querySelector(".like-btn-text, span:not(.font-mono)");
        if (textSpan && !btn.classList.contains("toc-icon-btn")) {
          textSpan.textContent = getI18nText("likePrompt", "Like");
        }
        if (btn.classList.contains("toc-icon-btn")) {
          btn.style.color = "";
          btn.setAttribute("title", getI18nText("likePrompt", "Like"));
        }
      }
    });
  }
  window.syncSeihakuLikeState = syncLikeState;

  function triggerLike(e, btn) {
    if (getPostLikedState()) {
      showToast(getI18nText("likeAlready", "Already liked"));
      return;
    }

    try {
      localStorage.setItem("seihaku_liked_" + window.location.pathname, "true");
    } catch (err) {}

    syncLikeState();

    if (btn) {
      btn.style.transform = "scale(1.12)";
      setTimeout(() => { btn.style.transform = "scale(1)"; }, 250);
    }

    const clickX = e ? e.clientX : window.innerWidth / 2;
    const clickY = e ? e.clientY : window.innerHeight / 2;
    spawnPetals(clickX, clickY);

    if (window.__SEIHAKU_BLOOM) {
      window.__SEIHAKU_BLOOM(clickX, clickY);
    }
    showToast(getI18nText("liked", "Liked"));
  }

  // 初始加载及 PJAX 完成时同步已点赞状态
  syncLikeState();
  document.addEventListener("pjax:complete", syncLikeState);

  /* ----------------------------------------------------------------------------
     7. 全局事件委托 (PJAX 兼容：点赞、分享、邮箱、赞赏、回到顶部)
     ---------------------------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    const target = e.target;
    if (!target) return;

    // 1. 赞赏按钮 (优先判断，防与 .post-like-btn 样式类冲突)
    const rewardBtn = target.closest("#post-reward-btn");
    if (rewardBtn) {
      e.preventDefault();
      toggleRewardModal();
      return;
    }

    // 2. 点赞按钮 (.post-like-btn, #post-like-btn, #toc-like-btn, .like-btn-trigger)
    const likeBtn = target.closest(
      ".post-like-btn, #post-like-btn, #toc-like-btn, .like-btn-trigger"
    );
    if (likeBtn && !likeBtn.closest("#post-reward-btn")) {
      e.preventDefault();
      triggerLike(e, likeBtn);
      return;
    }

    // 3. 分享链接复制按钮 (#post-share-btn, #toc-share-btn)
    const shareBtn = target.closest("#post-share-btn, #toc-share-btn, .post-share-btn");
    if (shareBtn) {
      e.preventDefault();
      copyShareLink(shareBtn);
      return;
    }

    // 4. 邮箱复制按钮 (.copy-email-btn, #copy-email-btn, #about-copy-email-btn)
    const emailBtn = target.closest(".copy-email-btn, #copy-email-btn, #about-copy-email-btn");
    if (emailBtn) {
      e.preventDefault();
      copyAuthorEmail(emailBtn);
      return;
    }

    // 友链预设信息一键复制按钮 (.copy-site-info-btn, #copy-site-info-btn)
    const siteInfoBtn = target.closest(".copy-site-info-btn, #copy-site-info-btn");
    if (siteInfoBtn) {
      e.preventDefault();
      copySiteInfo(siteInfoBtn);
      return;
    }

    // 5. 平滑回到顶部按钮 (#footer-back-to-top, #toc-top-btn)
    const topBtn = target.closest("#footer-back-to-top, #toc-top-btn, .footer-top-btn");
    if (topBtn) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      return;
    }
  });

  /* ----------------------------------------------------------------------------
     8. 全局正文图片破损防御与 GitHub Alert 提示块增强
     ---------------------------------------------------------------------------- */
  const markdownImgs = document.querySelectorAll(".markdown-body img");
  markdownImgs.forEach(function (img) {
    img.addEventListener("error", function () {
      if (img.classList.contains("post-cover-image") || img.closest(".seihaku-link-card")) {
        return;
      }
      img.style.display = "none";
      const fallbackBox = document.createElement("div");
      fallbackBox.className = "markdown-img-fallback";
      fallbackBox.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <span class="markdown-img-fallback-text"></span>
      `;
      // 替代文案以 textContent 写入，避免 alt 中的 HTML 被解析执行
      const altSpan = fallbackBox.querySelector(".markdown-img-fallback-text");
      if (altSpan) altSpan.textContent = img.alt || getI18nText("imageUnavailable", "Image unavailable");
      img.parentNode.insertBefore(fallbackBox, img);
    });
  });

  // 9. 为正文数据表格自动注入响应式自适应横向滚动包裹层
  function initResponsiveTables(scope) {
    const root = scope || document;
    root.querySelectorAll(".markdown-body table").forEach(function (table) {
      if (!table.closest(".table-wrapper") && !table.closest(".markdown-table-wrapper") && !table.closest("figure.highlight")) {
        const wrapper = document.createElement("div");
        wrapper.className = "table-wrapper markdown-table-wrapper";
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
      }
    });
  }
  initResponsiveTables();
  window.initSeihakuTables = initResponsiveTables;

  // 解析 GitHub 风格 Alert 提示块 (> [!NOTE], [!TIP], etc.)
  function initMarkdownAlerts() {
    document.querySelectorAll(".markdown-body blockquote").forEach(function (bq) {
      if (bq.dataset.alertParsed) return;
      bq.dataset.alertParsed = "true";
      const firstP = bq.querySelector("p");
      if (!firstP) return;
      const raw = firstP.innerHTML.trim();
      const match = raw.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s*<br\s*\/?>)?/i);
      if (match) {
        const type = match[1].toLowerCase();
        bq.classList.add("markdown-alert", "markdown-alert-" + type);
        const iconMap = {
          note: '<i class="fas fa-info-circle"></i>',
          tip: '<i class="far fa-lightbulb"></i>',
          important: '<i class="fas fa-exclamation-circle"></i>',
          warning: '<i class="fas fa-exclamation-triangle"></i>',
          caution: '<i class="fas fa-fire"></i>'
        };
        const icon = iconMap[type] || '<i class="fas fa-info-circle"></i>';
        firstP.innerHTML = `<span class="alert-title font-mono">${icon} <span>${match[1]}</span></span>` + raw.replace(match[0], "");
      }
    });
  }
  initMarkdownAlerts();
  window.initSeihakuAlerts = initMarkdownAlerts;

  // 10. 分栏选项卡 (Tabs) 切换
  function initSeihakuTabs(scope) {
    const root = scope || document;
    root.querySelectorAll(".seihaku-tabs").forEach(function (tabContainer) {
      if (tabContainer.dataset.tabsBound) return;
      tabContainer.dataset.tabsBound = "true";
      const navBtns = tabContainer.querySelectorAll(".seihaku-tab-btn");
      const panes = tabContainer.querySelectorAll(".seihaku-tab-pane");

      navBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const targetId = btn.getAttribute("data-target");
          navBtns.forEach((b) => b.classList.remove("is-active"));
          panes.forEach((p) => p.classList.remove("is-active"));
          btn.classList.add("is-active");
          const targetPane = tabContainer.querySelector("#" + targetId);
          if (targetPane) targetPane.classList.add("is-active");

          if (window.gsap) {
            window.gsap.fromTo(btn, { scale: 0.94 }, { scale: 1, duration: 0.25, ease: "back.out(2)" });
          }
        });
      });
    });
  }
  initSeihakuTabs();
  window.initSeihakuTabs = initSeihakuTabs;

  // 11. 密码保护文稿解密
  window.unlockSeihakuPost = function (e) {
    if (e) e.preventDefault();
    const box = document.getElementById("post-protected-box");
    const input = document.getElementById("post-unlock-pwd");
    if (!box || !input) return;
    const pwd = input.value.trim();
    const correctSalt = box.getAttribute("data-salt");
    if (pwd === correctSalt) {
      const cipher = box.getAttribute("data-cipher");
      try {
        const binary = atob(cipher);
        const bytes = Uint8Array.from(binary, function (ch) { return ch.charCodeAt(0); });
        const decoded = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
        const body = document.getElementById("article-body");
        if (body) {
          body.innerHTML = decoded;
          if (window.initSeihakuCodeBlocks) window.initSeihakuCodeBlocks(body);
          if (window.initSeihakuLightbox) window.initSeihakuLightbox();
          if (window.initSeihakuTables) window.initSeihakuTables(body);
          if (window.initSeihakuTabs) window.initSeihakuTabs(body);
        }
        if (window.showSeihakuToast) window.showSeihakuToast(getI18nText("postUnlockSuccess", "Unlocked"));
      } catch (err) {
        console.error(err);
        if (window.showSeihakuToast) window.showSeihakuToast(getI18nText("postUnlockFail", "Failed to decode this post"));
      }
    } else {
      if (window.showSeihakuToast) window.showSeihakuToast(getI18nText("wrongPassword", "Wrong password"));
      input.value = "";
      input.focus();
    }
  };

  // 12. 毛玻璃遮罩点击/触控显现
  document.addEventListener("click", function (e) {
    const blurSpan = e.target.closest(".seihaku-blur-text");
    if (blurSpan) {
      blurSpan.classList.toggle("is-unblurred");
    }
  });

  // 13. 复制自动追加版权后缀（可选，默认关闭；由 post.copyright.copy_attribution 开启）
  document.addEventListener("copy", function (e) {
    const i18n = window.__SEIHAKU_I18N__ || {};
    if (!i18n.copyAttributionEnabled) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const text = selection.toString();
    const targetEl = e.target && e.target.closest ? e.target : null;
    if (text.length > 150 && !(targetEl && targetEl.closest("pre, code, .code-mac-enhanced, input, textarea"))) {
      const pageTitle = document.title || "";
      const pageUrl = window.location.href;
      const author = i18n.author || document.querySelector('meta[name="author"]')?.getAttribute("content") || "";
      const template = i18n.copyAttributionTpl || "\n\n----\nAuthor: %s\nSource: %s\nLink: %s\n";
      const values = [author, pageTitle, pageUrl];
      let valueIdx = 0;
      const copyrightSuffix = template.replace(/%s/g, function () {
        return values[valueIdx++] !== undefined ? values[valueIdx - 1] : "";
      });
      if (e.clipboardData) {
        e.clipboardData.setData("text/plain", text + copyrightSuffix);
        e.preventDefault();
      }
      if (typeof window.showSeihakuToast === "function") {
        window.showSeihakuToast(i18n.copyAttributionNotice || "Copied with attribution");
      }
    }
  });

  /* ----------------------------------------------------------------------------
     9. 顶栏二级导航下拉浮岛交互加固 (Global Delegation · PJAX 安全)
     ---------------------------------------------------------------------------- */
  const navGroupSelector = ".capsule-dock-group, .capsule-dock-more-group";
  const navTriggerSelector = ".capsule-dock-group-btn, .capsule-dock-more-btn";

  function getNavGroups() {
    return Array.from(document.querySelectorAll(navGroupSelector));
  }

  function closeNavGroup(group) {
    if (!group) return;
    group.classList.remove("is-open");
    const btn = group.querySelector(navTriggerSelector);
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function closeAllNavGroups(except) {
    getNavGroups().forEach(function (group) {
      if (group !== except) closeNavGroup(group);
    });
  }

  function openNavGroup(group) {
    if (!group) return;
    closeAllNavGroups(group);
    group.classList.add("is-open");
    const btn = group.querySelector(navTriggerSelector);
    if (btn) btn.setAttribute("aria-expanded", "true");
  }

  // 点击触发器：触屏、点击箭头或占位链接时切换下拉面板
  document.addEventListener("click", function (e) {
    const trigger = e.target.closest && e.target.closest(navTriggerSelector);
    if (!trigger) return;
    const group = trigger.closest(navGroupSelector);
    if (!group) return;

    const isChevron = !!e.target.closest(".nav-chevron-icon, .more-chevron-icon");
    const targetHref = trigger.getAttribute("href");
    const isPlaceholder = !targetHref || targetHref === "#" || targetHref === "javascript:void(0);";

    if (isChevron || isPlaceholder || window.innerWidth <= 1024) {
      e.preventDefault();
      e.stopPropagation();
      if (group.classList.contains("is-open")) {
        closeNavGroup(group);
      } else {
        openNavGroup(group);
      }
    }
  });

  // 鼠标悬停：保持展开并关闭其他面板（委托到 document，PJAX 替换顶栏后依然生效）
  let navLeaveTimeout = null;
  let navHoverGroup = null;
  document.addEventListener("mouseover", function (e) {
    const group = e.target.closest && e.target.closest(navGroupSelector);
    if (!group) return;
    if (navLeaveTimeout) {
      clearTimeout(navLeaveTimeout);
      navLeaveTimeout = null;
    }
    navHoverGroup = group;
    openNavGroup(group);
  });
  document.addEventListener("mouseout", function (e) {
    const group = e.target.closest && e.target.closest(navGroupSelector);
    if (!group || group !== navHoverGroup) return;
    const related = e.relatedTarget;
    if (related && group.contains(related)) return;
    if (navLeaveTimeout) clearTimeout(navLeaveTimeout);
    navLeaveTimeout = setTimeout(function () {
      closeNavGroup(group);
      if (navHoverGroup === group) navHoverGroup = null;
    }, 200);
  });

  // 点击页面其他区域 / 焦点移出时收起所有下拉面板
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(navGroupSelector)) {
      closeAllNavGroups(null);
    }
  });

  document.addEventListener("focusin", function (e) {
    const activeGroup = e.target.closest ? e.target.closest(navGroupSelector) : null;
    closeAllNavGroups(activeGroup);
  });

  // 键盘导航：ArrowDown / ArrowUp 展开，方向键在卡片间移动焦点，Esc 收起
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllNavGroups(null);
      return;
    }

    const trigger = e.target.closest ? e.target.closest(navTriggerSelector) : null;
    if (trigger) {
      const group = trigger.closest(navGroupSelector);
      const dropdown = group ? group.querySelector(".capsule-dock-dropdown") : null;
      if (!dropdown) return;
      const items = Array.from(dropdown.querySelectorAll(".dropdown-grid-card"));
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        openNavGroup(group);
        items[0].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        openNavGroup(group);
        items[items.length - 1].focus();
      }
      return;
    }

    const card = e.target.closest ? e.target.closest(".capsule-dock-dropdown .dropdown-grid-card") : null;
    if (!card) return;
    const dropdownPanel = card.closest(".capsule-dock-dropdown");
    const items = Array.from(dropdownPanel.querySelectorAll(".dropdown-grid-card"));
    const idx = items.indexOf(card);
    if (idx === -1) return;
    const cols = dropdownPanel.classList.contains("is-grid") && window.innerWidth > 640 ? 2 : 1;
    let nextIdx = -1;
    if (e.key === "ArrowDown") nextIdx = idx + cols;
    else if (e.key === "ArrowUp") nextIdx = idx - cols;
    else if (e.key === "ArrowRight") nextIdx = idx + 1;
    else if (e.key === "ArrowLeft") nextIdx = idx - 1;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = items.length - 1;
    else return;
    e.preventDefault();
    if (nextIdx >= 0 && nextIdx < items.length) {
      items[nextIdx].focus();
    }
  });

  /* ----------------------------------------------------------------------------
     9.1 移动端全站抽屉手风琴折叠面板交互 (Delegated Accordion Controller)
     ---------------------------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    const headerBtn = e.target.closest && e.target.closest(".mobile-accordion-header");
    if (!headerBtn) return;
    const section = headerBtn.closest(".mobile-accordion-section");
    if (!section) return;
    e.preventDefault();
    e.stopPropagation();
    const isExpanded = section.classList.toggle("is-expanded");
    headerBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
    const body = section.querySelector(".mobile-accordion-body");
    if (body) body.setAttribute("aria-hidden", isExpanded ? "false" : "true");
  });

  /* ----------------------------------------------------------------------------
     10. 移动端全站更多抽屉手势与弹层控制器 (PJAX 安全委托版)
     ---------------------------------------------------------------------------- */
  function getMobileMoreTrigger() {
    return document.getElementById("mobile-more-trigger");
  }
  function getMobileSheet() {
    return document.getElementById("mobile-more-sheet");
  }
  function getMobileBackdrop() {
    return document.getElementById("mobile-more-sheet-backdrop");
  }

  function openMobileSheet() {
    const mobileSheet = getMobileSheet();
    const mobileBackdrop = getMobileBackdrop();
    const mobileMoreTrigger = getMobileMoreTrigger();
    if (mobileSheet && mobileBackdrop) {
      try {
        mobileSheet.removeAttribute("inert");
      } catch (e) {}
      mobileSheet.setAttribute("aria-hidden", "false");
      mobileBackdrop.classList.add("is-active");
      mobileBackdrop.setAttribute("aria-hidden", "false");
      mobileSheet.classList.add("is-open");
      document.body.classList.add("mobile-sheet-open");
      document.body.style.overflow = "hidden";
      if (mobileMoreTrigger) mobileMoreTrigger.setAttribute("aria-expanded", "true");
    }
  }

  function closeMobileSheet(restoreFocus = true) {
    const mobileSheet = getMobileSheet();
    const mobileBackdrop = getMobileBackdrop();
    const mobileMoreTrigger = getMobileMoreTrigger();
    if (mobileSheet && mobileBackdrop) {
      mobileSheet.classList.remove("is-open");
      mobileSheet.setAttribute("aria-hidden", "true");
      mobileBackdrop.classList.remove("is-active");
      mobileBackdrop.setAttribute("aria-hidden", "true");
      document.body.classList.remove("mobile-sheet-open");
      document.body.style.overflow = "";
      mobileSheet.style.transform = "";
      try {
        mobileSheet.setAttribute("inert", "");
      } catch (e) {}
      if (mobileMoreTrigger) {
        mobileMoreTrigger.setAttribute("aria-expanded", "false");
        if (restoreFocus && typeof mobileMoreTrigger.focus === "function") {
          try {
            mobileMoreTrigger.focus();
          } catch (e) {}
        }
      }
    }
  }

  window.closeSeihakuMobileSheet = closeMobileSheet;

  // 以下交互统一使用 document 委托，保证 PJAX 替换底栏与抽屉 DOM 后依然正常工作
  document.addEventListener("click", function (e) {
    const trigger = e.target.closest && e.target.closest("#mobile-more-trigger");
    if (trigger) {
      e.preventDefault();
      e.stopPropagation();
      openMobileSheet();
      return;
    }
    const closeBtn = e.target.closest && e.target.closest("#mobile-sheet-close-btn");
    if (closeBtn) {
      e.preventDefault();
      closeMobileSheet();
      return;
    }
    const backdrop = e.target.closest && e.target.closest("#mobile-more-sheet-backdrop");
    if (backdrop) {
      closeMobileSheet();
      return;
    }
  });

  // 移动端抽屉 Apple HIG 下拉阻尼跟手手势关闭 (PJAX 重建后自动重绑)
  function initSeihakuMobileSheet() {
    const mobileSheet = getMobileSheet();
    if (!mobileSheet) return;
    const handle = mobileSheet.querySelector(".mobile-sheet-drag-handle") || mobileSheet.querySelector(".mobile-sheet-handle-bar");
    if (!handle || handle.getAttribute("data-drag-bound") === "true") return;
    handle.setAttribute("data-drag-bound", "true");

    let startY = 0;
    let currentY = 0;
    let isDragging = false;

    handle.addEventListener("touchstart", function (e) {
      startY = e.touches[0].clientY;
      currentY = startY;
      isDragging = true;
      mobileSheet.style.transition = "none";
    }, { passive: true });

    handle.addEventListener("touchmove", function (e) {
      if (!isDragging) return;
      currentY = e.touches[0].clientY;
      const diff = currentY - startY;
      if (diff > 0) {
        const dampened = Math.pow(diff, 0.88);
        mobileSheet.style.transform = "translateY(" + dampened + "px)";
      }
    }, { passive: true });

    handle.addEventListener("touchend", function () {
      if (!isDragging) return;
      isDragging = false;
      mobileSheet.style.transition = "";
      const diff = currentY - startY;
      if (diff > 80) {
        closeMobileSheet();
      }
      mobileSheet.style.transform = "";
    });
  }
  initSeihakuMobileSheet();
  window.initSeihakuMobileSheet = initSeihakuMobileSheet;

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const sheet = getMobileSheet();
      if (sheet && sheet.classList.contains("is-open")) {
        closeMobileSheet();
      }
    }
  });

  // 全局事件委托：保证在 PJAX 动态替换头部后搜索按钮依然 100% 响应
  document.addEventListener("click", function (e) {
    const searchTrigger = e.target.closest && e.target.closest("#header-search-btn, #mobile-sheet-search-btn, #toc-search-btn, #mobile-nav-search-btn");
    if (searchTrigger) {
      e.preventDefault();
      openSearchModal();
    }
  });

  window.openSeihakuSearch = openSearchModal;
  window.closeSeihakuSearch = closeSearchModal;

  /* ----------------------------------------------------------------------------
     11. 全站即时检索面板 (Spotlight Search Modal · ⌘K / Ctrl+K)
     ---------------------------------------------------------------------------- */
  const searchBackdrop = document.getElementById("seihaku-search-backdrop");
  const searchInput = document.getElementById("seihaku-search-input");
  const searchResults = document.getElementById("seihaku-search-results");
  const searchEscBtn = document.getElementById("seihaku-search-esc-btn");
  let searchIndexCache = null;

  function escapeSearchHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSiteRootPath() {
    const root = (window.__SEIHAKU_FEATURES__ && window.__SEIHAKU_FEATURES__.root) || "/";
    return root.endsWith("/") ? root : root + "/";
  }

  function resolveHitUrl(url) {
    if (!url) return "#";
    if (/^(https?:)?\/\//i.test(url) || url.startsWith("#") || url.startsWith("mailto:")) return url;

    // HTTP(S) 环境下搜索索引 URL 为根绝对路径（已包含 config.root），不受 PJAX 相对路径变化影响
    if (window.location.protocol !== "file:") {
      if (url.startsWith("/")) return url;
      return getSiteRootPath() + url.replace(/^\/+/, "");
    }

    // file:// 离线直接打开时，借助 html_relativizer 注入的 site-root 元数据还原相对路径
    const metaRoot = document.querySelector('meta[name="site-root"]');
    const siteRoot = metaRoot ? (metaRoot.getAttribute('content') || "") : "";
    const configRoot = getSiteRootPath();
    let clean = url.replace(/^\/+/, "");
    if (configRoot !== "/") {
      const bare = configRoot.replace(/^\/+|\/+$/g, "");
      if (clean === bare) clean = "";
      else if (clean.startsWith(bare + "/")) clean = clean.slice(bare.length + 1);
    }
    let target = clean.startsWith("..") ? clean : (siteRoot + clean);
    const parts = target.split(/([?#].*)/s);
    let base = parts[0];
    const suffix = parts.slice(1).join("");
    if (!/\.[a-z0-9]+$/i.test(base)) {
      target = base.replace(/\/+$/, "") + "/index.html" + suffix;
    }
    return target;
  }

  let searchIndexPromise = null;
  function loadSearchIndex() {
    if (searchIndexCache) return Promise.resolve(searchIndexCache);
    if (window.__SEIHAKU_SEARCH_DATA__ && Array.isArray(window.__SEIHAKU_SEARCH_DATA__)) {
      searchIndexCache = window.__SEIHAKU_SEARCH_DATA__;
      return Promise.resolve(searchIndexCache);
    }
    if (searchIndexPromise) return searchIndexPromise;

    const root = getSiteRootPath();
    const defaultSearchUrl = root + 'search.json';
    const configuredUrl = (window.__SEIHAKU_FEATURES__ && window.__SEIHAKU_FEATURES__.searchUrl) || defaultSearchUrl;
    // file:// 离线模式沿用构建时注入的相对路径；HTTP(S) 使用稳定的根路径，避免 PJAX 后相对路径失效
    const searchUrl = window.location.protocol === 'file:' ? configuredUrl : defaultSearchUrl;
    searchIndexPromise = fetch(searchUrl)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        searchIndexCache = Array.isArray(data) ? data : [];
        searchIndexPromise = null;
        return searchIndexCache;
      })
      .catch(() => {
        searchIndexPromise = null;
        return [];
      });
    return searchIndexPromise;
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightKeywords(str, query) {
    if (!str) return "";
    const safeStr = escapeSearchHtml(str);
    const q = (query || "").trim();
    if (!q) return safeStr;
    const reg = new RegExp(`(${escapeRegex(escapeSearchHtml(q))})`, 'gi');
    return safeStr.replace(reg, '<mark class="seihaku-search-mark">$1</mark>');
  }

  let activeHitIndex = -1;
  function updateActiveSearchHit(hits) {
    hits.forEach((h, idx) => {
      if (idx === activeHitIndex) {
        h.classList.add("is-selected");
        h.scrollIntoView({ block: "nearest", behavior: "smooth" });
      } else {
        h.classList.remove("is-selected");
      }
    });
  }

  function renderSearchHits(query) {
    if (!searchResults) return;
    const q = (query || "").trim().toLowerCase();
    activeHitIndex = -1;
    loadSearchIndex().then((items) => {
      // 若请求返回时用户已继续输入，忽略过期结果，由最新一次输入负责渲染
      if (searchInput && searchInput.value.trim().toLowerCase() !== q) return;
      if (!q) {
        const recent = items.slice(0, 6);
        const emptyHint = getI18nText("searchEmpty", "Type keywords to search");
        if (!recent.length) {
          searchResults.innerHTML = `<div class="seihaku-search-empty font-serif">${emptyHint}</div>`;
          return;
        }
        searchResults.innerHTML = recent
          .map(
            (item) => `
          <a href="${escapeSearchHtml(resolveHitUrl(item.url))}" class="seihaku-search-hit">
            <div class="seihaku-search-hit-top">
              <span class="seihaku-search-hit-title">${escapeSearchHtml(item.title)}</span>
              <span class="seihaku-search-hit-badge">${escapeSearchHtml(item.category || getI18nText("searchCategoryFallback", "Writing"))}</span>
            </div>
            <div class="seihaku-search-hit-snippet">${escapeSearchHtml(item.summary || "")}</div>
          </a>`
          )
          .join("");
        return;
      }

      const queryWords = q.split(/\s+/).filter(Boolean);
      const matched = items.filter((item) => {
        const title = (item.title || "").toLowerCase();
        const cat = (item.category || "").toLowerCase();
        const tags = Array.isArray(item.tags) ? item.tags.map(t => t.toLowerCase()).join(' ') : '';
        const sum = (item.summary || "").toLowerCase();
        const cnt = (item.content || "").toLowerCase();
        const combined = `${title} ${cat} ${tags} ${sum} ${cnt}`;
        return queryWords.every((w) => combined.includes(w));
      });

      function extractSnippet(item, words) {
        const text = item.content || item.summary || "";
        if (!text) return "";
        const lower = text.toLowerCase();
        let hitIdx = -1;
        for (const w of words) {
          const idx = lower.indexOf(w);
          if (idx !== -1 && (hitIdx === -1 || idx < hitIdx)) {
            hitIdx = idx;
          }
        }
        if (hitIdx === -1) {
          return (item.summary || text).slice(0, 140);
        }
        const start = Math.max(0, hitIdx - 35);
        const end = Math.min(text.length, hitIdx + 75);
        let slice = text.slice(start, end).trim();
        if (start > 0) slice = "..." + slice;
        if (end < text.length) slice = slice + "...";
        return slice;
      }

      if (!matched.length) {
        const noResTpl = getI18nText("searchNoResult", "No results for \"%s\"");
        const noResMsg = noResTpl.replace("%s", escapeSearchHtml(query));
        searchResults.innerHTML = `<div class="seihaku-search-empty font-serif">${noResMsg}</div>`;
        return;
      }

      searchResults.innerHTML = matched
        .slice(0, 15)
        .map(
          (item) => `
        <a href="${escapeSearchHtml(resolveHitUrl(item.url))}" class="seihaku-search-hit">
          <div class="seihaku-search-hit-top">
            <span class="seihaku-search-hit-title">${highlightKeywords(item.title, query)}</span>
            <span class="seihaku-search-hit-badge">${escapeSearchHtml(item.category || getI18nText("searchCategoryFallback", "Writing"))} · ${escapeSearchHtml(item.date || "")}</span>
          </div>
          <div class="seihaku-search-hit-snippet">${highlightKeywords(extractSnippet(item, queryWords), query)}</div>
        </a>`
        )
        .join("");
    });
  }

  let searchTriggerElement = null;

  // 保留视口内隐藏区域的无障碍/焦点状态一致：遮罩隐藏时标记 inert，避免 Tab 逃逸
  function setSearchInert(isOpen) {
    if (!searchBackdrop) return;
    try {
      if (isOpen) {
        searchBackdrop.removeAttribute("inert");
      } else {
        searchBackdrop.setAttribute("inert", "");
      }
    } catch (e) {}
  }

  function openSearchModal() {
    if (!searchBackdrop) return;
    searchTriggerElement = document.activeElement;
    closeMobileSheet(false);
    setSearchInert(true);
    searchBackdrop.classList.add("is-open");
    searchBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderSearchHits(searchInput ? searchInput.value : "");
    if (searchInput) {
      const focusSearchInput = function () {
        try {
          searchInput.focus({ preventScroll: true });
        } catch (err) {
          try { searchInput.focus(); } catch (e) {}
        }
      };
      // 强制一次样式计算确保浮层已脱离 visibility:hidden，再聚焦输入框
      void searchBackdrop.offsetWidth;
      focusSearchInput();
      requestAnimationFrame(function () {
        if (searchBackdrop.classList.contains("is-open") && document.activeElement !== searchInput) {
          focusSearchInput();
        }
      });
    }
  }

  function closeSearchModal() {
    if (!searchBackdrop) return;
    searchBackdrop.classList.remove("is-open");
    searchBackdrop.setAttribute("aria-hidden", "true");
    setSearchInert(false);
    document.body.style.overflow = "";
    activeHitIndex = -1;
    if (searchTriggerElement && typeof searchTriggerElement.focus === "function") {
      try {
        if (searchTriggerElement.closest && searchTriggerElement.closest("#mobile-more-sheet")) {
          const moreTrigger = getMobileMoreTrigger();
          if (moreTrigger && typeof moreTrigger.focus === "function") {
            moreTrigger.focus();
          }
        } else {
          searchTriggerElement.focus();
        }
      } catch (err) {}
      searchTriggerElement = null;
    }
  }

  if (searchEscBtn) searchEscBtn.addEventListener("click", closeSearchModal);
  if (searchBackdrop) {
    searchBackdrop.addEventListener("click", function (e) {
      if (e.target === searchBackdrop) closeSearchModal();
    });
  }

  let searchDebounce = null;
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        renderSearchHits(e.target.value);
      }, 120);
    });
  }

  window.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchBackdrop && searchBackdrop.classList.contains("is-open")) {
        closeSearchModal();
      } else {
        openSearchModal();
      }
    } else if (e.key === "Escape" && searchBackdrop && searchBackdrop.classList.contains("is-open")) {
      closeSearchModal();
    } else if (searchBackdrop && searchBackdrop.classList.contains("is-open")) {
      // Spotlight 模态浮层焦点循环锁 (Focus Trap)
      if (e.key === "Tab") {
        const dialog = searchBackdrop.querySelector(".seihaku-search-dialog");
        if (dialog) {
          const focusables = Array.from(dialog.querySelectorAll('input, button, kbd, a[href], [tabindex]:not([tabindex="-1"])'))
            .filter(el => !el.disabled && el.offsetParent !== null);
          if (focusables.length > 0) {
            const firstEl = focusables[0];
            const lastEl = focusables[focusables.length - 1];
            if (e.shiftKey) {
              if (document.activeElement === firstEl || !dialog.contains(document.activeElement)) {
                e.preventDefault();
                lastEl.focus();
              }
            } else {
              if (document.activeElement === lastEl) {
                e.preventDefault();
                firstEl.focus();
              }
            }
          }
        }
        return;
      }

      const hits = searchResults ? searchResults.querySelectorAll(".seihaku-search-hit") : [];
      if (!hits.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (activeHitIndex === -1) {
          activeHitIndex = 0;
        } else {
          activeHitIndex = (activeHitIndex + 1) % hits.length;
        }
        updateActiveSearchHit(hits);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (activeHitIndex <= 0) {
          activeHitIndex = hits.length - 1;
        } else {
          activeHitIndex = activeHitIndex - 1;
        }
        updateActiveSearchHit(hits);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (activeHitIndex === -1 && hits.length > 0) {
          hits[0].click();
        } else if (activeHitIndex >= 0 && hits[activeHitIndex]) {
          hits[activeHitIndex].click();
        }
      }
    }
  });

  /* ----------------------------------------------------------------------------
     14. 自动为正文外部链接添加 target="_blank" 与 rel="noopener noreferrer"
     ---------------------------------------------------------------------------- */
  function secureExternalLinks(root) {
    const scope = root || document;
    scope.querySelectorAll(".markdown-body a[href]").forEach(function (link) {
      // 尊重作者显式指定的 target / rel / download 以及链接卡片类链接
      if (link.hasAttribute("download") || link.hasAttribute("data-lightbox") || link.classList.contains("link-card")) return;
      const href = link.getAttribute("href");
      if (!href || !(href.startsWith("http://") || href.startsWith("https://") || href.startsWith("//"))) return;
      try {
        const linkUrl = new URL(href, window.location.href);
        if (linkUrl.origin === window.location.origin) return;
        if (!link.hasAttribute("target")) link.setAttribute("target", "_blank");
        const relTokens = (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
        if (relTokens.indexOf("noopener") === -1) relTokens.push("noopener");
        if (relTokens.indexOf("noreferrer") === -1) relTokens.push("noreferrer");
        link.setAttribute("rel", relTokens.join(" "));
      } catch (e) {}
    });
  }
  secureExternalLinks();
  window.secureSeihakuLinks = secureExternalLinks;
});
