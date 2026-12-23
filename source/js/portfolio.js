/**
 * 🍃 栖白 (Theme Seihaku) - GitHub 开源项目动态展厅客户端交互引擎
 * 支持：纯客户端零配置直连 GitHub API、Star/Fork 数据实时刷新、骨架屏平滑渐入
 */

function initSeihakuPortfolio() {
  const container = document.getElementById("portfolio-grid");
  if (!container) return;
  const i18n = window.__SEIHAKU_I18N__ || {};
  function t(key, fallback) { return i18n[key] || fallback || ''; }

  const username = container.dataset.ghUser;
  const source = container.dataset.source || "github";
  const sortType = container.dataset.sort || "stars";
  const limit = parseInt(container.dataset.limit || "12", 10);
  const excludeForks = container.dataset.excludeForks !== "false";

  const hasStaticCards = container.querySelectorAll(".portfolio-card").length > 0;

  // 如果已经有静态生成的卡片且不是强制纯 GitHub，则只做轻量数据增强
  if (hasStaticCards && source !== "github") {
    return;
  }

  // 如果没有用户名，直接展示空状态
  if (!username) {
    if (!hasStaticCards) {
      container.innerHTML = `
        <div class="seihaku-empty-state" style="grid-column: 1 / -1;">
          <i class="fab fa-github seihaku-empty-state-icon"></i>
          <p class="seihaku-empty-state-title">${escapeHtml(t('portfolioNoUser', 'GitHub username is not configured'))}</p>
          <p class="seihaku-empty-state-desc">${escapeHtml(t('portfolioNoUserDesc', 'Set portfolio.github.username in the theme config.'))}</p>
        </div>
      `;
    }
    return;
  }

  // 纯客户端拉取 GitHub Repos
  const apiUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`;

  fetch(apiUrl, {
    headers: {
      Accept: "application/vnd.github.v3+json"
    }
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`GitHub API HTTP ${res.status}`);
      }
      return res.json();
    })
    .then((repos) => {
      if (!Array.isArray(repos) || repos.length === 0) {
        if (!hasStaticCards) {
          container.innerHTML = `
            <div class="seihaku-empty-state" style="grid-column: 1 / -1;">
              <i class="fas fa-cube seihaku-empty-state-icon"></i>
              <p class="seihaku-empty-state-title">${escapeHtml(t('portfolioNoRepos', 'No public repositories found'))}</p>
            </div>
          `;
        }
        return;
      }

      let filtered = repos;
      if (excludeForks) {
        filtered = filtered.filter((r) => !r.fork);
      }

      // 排序
      filtered.sort((a, b) => {
        if (sortType === "stars") {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at) - new Date(a.updated_at);
      });

      const selected = filtered.slice(0, limit);

      const featuredFirst = container.dataset.featuredFirst !== "false";
      if (featuredFirst && selected.length >= 2) {
        container.classList.add("is-featured-layout");
      }

      // 渲染卡片
      const cardsHtml = selected
        .map((r, idx) => {
          const coverUrl = `https://opengraph.githubassets.com/1/${r.full_name}`;
          const language = r.language || "Open Source";
          const desc = r.description || t('portfolioNoDesc', 'No description provided.');
          const topics = Array.isArray(r.topics) && r.topics.length ? r.topics.slice(0, 4) : [language];
          const hasHomepage = r.homepage && r.homepage.trim().length > 0;
          const isFeatured = featuredFirst && selected.length >= 2 && idx === 0;

          const techLine = topics.map((t) => escapeHtml(t)).join(" · ");

          const previewBtn = hasHomepage
            ? `
              <a href="${escapeHtml(r.homepage)}" class="portfolio-link-btn" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(t('liveDemo', 'Live Demo'))}</span>
                <i class="fas fa-arrow-right" style="font-size: 0.78em;"></i>
              </a>
            `
            : "";

          return `
            <article class="portfolio-card fade-in${isFeatured ? " is-featured" : ""}">
              <div class="portfolio-cover-frame">
                <img src="${escapeHtml(coverUrl)}" alt="${escapeHtml(r.name)}" loading="lazy" onerror="this.closest('.portfolio-cover-frame').style.display='none';">
              </div>
              <div class="portfolio-content-body">
                <div class="portfolio-item-meta">${escapeHtml(language)}</div>
                <h2 class="portfolio-item-title font-serif">${escapeHtml(r.name)}</h2>
                <p class="portfolio-item-desc">${escapeHtml(desc)}</p>

                <div class="portfolio-tech-line">
                  ${techLine}
                </div>

                <div class="portfolio-links-row">
                  ${previewBtn}
                  <a href="${escapeHtml(r.html_url)}" class="portfolio-link-btn is-secondary" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-github"></i>
                    <span>${escapeHtml(t('githubRepo', 'Source Code'))}</span>
                  </a>
                  <span class="portfolio-metrics-text">
                    ⭐ ${r.stargazers_count} · 🍴 ${r.forks_count}
                  </span>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      container.innerHTML = cardsHtml;
    })
    .catch((err) => {
      console.warn("[Portfolio Engine] Client GitHub fetch failed:", err);
      // 如果本来没有静态内容，展示降级提示
      if (!hasStaticCards) {
        container.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-tertiary);">
            <p>${escapeHtml(t('portfolioFetchError', 'Unable to load GitHub data right now.'))}</p>
            <a href="https://github.com/${encodeURIComponent(username)}" target="_blank" rel="noopener noreferrer" style="color: var(--color-accent); font-family: var(--font-mono); font-size: 0.85rem; margin-top: 8px; display: inline-block;">${escapeHtml(t('portfolioVisitGithub', 'Visit GitHub @%s').replace('%s', username))} →</a>
          </div>
        `;
      }
    });

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}

window.initSeihakuPortfolio = initSeihakuPortfolio;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSeihakuPortfolio);
} else {
  initSeihakuPortfolio();
}
