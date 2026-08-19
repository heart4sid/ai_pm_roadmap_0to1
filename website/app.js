// ===================================
// AI PM MASTERY — APP LOGIC
// ===================================

// File mapping for each page
const PAGE_FILES = {
    overview: null, // custom HTML
    phase1: '/Phase_1_PM_Foundations.md',
    phase2: '/Phase_2_AI_ML_Literacy.md',
    phase3: '/Phase_3_Evaluations_Probabilistic_Thinking.md',
    phase4: '/Phase_4_Case_Studies_Product_Sense.md',
    phase5: '/Phase_5_Build_and_Ship.md',
    phase6: '/Phase_6_Interview_Preparation.md',
    phase7: '/Phase_7_Profile_Optimization_Job_Hunt.md',
    tools: '/Tools_and_AI_Products_Guide.md',
    resources: '/Free_YouTube_and_Blogs_Direct_Links.md',
    glossary: '/AI_PM_Glossary.md',
    tracker: '/Study_Progress_Tracker.md'
};

// Cache for loaded content
const contentCache = {};

// State
let currentPage = 'overview';
let allContent = {};

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    setupSVGGradient();
    setupNavigation();
    setupSearch();
    setupThemeToggle();
    setupSidebar();
    loadPage('overview');
    updateProgress();
});

function setupSVGGradient() {
    const svg = document.querySelector('.progress-ring');
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'progressGradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '100%');

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#7c5cff');

    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#5ce0d8');

    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    svg.insertBefore(defs, svg.firstChild);
}

// ===================================
// NAVIGATION
// ===================================

function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            loadPage(page);
            // Close sidebar on mobile
            if (window.innerWidth <= 1024) {
                document.getElementById('sidebar').classList.remove('open');
            }
        });
    });
}

function setActiveNav(page) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });
}

// ===================================
// CONTENT LOADING
// ===================================

async function loadPage(page) {
    currentPage = page;
    setActiveNav(page);

    const contentArea = document.getElementById('contentArea');
    const markdownEl = document.getElementById('markdownContent');
    const loader = document.getElementById('contentLoader');

    // Show loader
    markdownEl.innerHTML = '';
    loader.classList.add('visible');

    if (page === 'overview') {
        loader.classList.remove('visible');
        markdownEl.innerHTML = getOverviewHTML();
        setupOverviewCards();
        contentArea.style.animation = 'none';
        contentArea.offsetHeight; // trigger reflow
        contentArea.style.animation = 'fadeIn 0.4s ease';
        return;
    }

    const filePath = PAGE_FILES[page];
    if (!filePath) {
        loader.classList.remove('visible');
        markdownEl.innerHTML = '<p>Page not found.</p>';
        return;
    }

    try {
        let content;
        if (contentCache[page]) {
            content = contentCache[page];
        } else {
            const response = await fetch(filePath);
            if (!response.ok) throw new Error(`Failed to load ${filePath}`);
            content = await response.text();
            contentCache[page] = content;
            allContent[page] = content;
        }

        loader.classList.remove('visible');

        // Configure marked
        marked.setOptions({
            breaks: true,
            gfm: true
        });

        let html = marked.parse(content);
        html = processCallouts(html);

        markdownEl.innerHTML = html;

        // Make links open in new tab
        markdownEl.querySelectorAll('a').forEach(link => {
            if (link.href && !link.href.startsWith('#')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });

        // Animate in
        contentArea.style.animation = 'none';
        contentArea.offsetHeight;
        contentArea.style.animation = 'fadeIn 0.4s ease';

        // Scroll to top
        contentArea.scrollTo(0, 0);
        window.scrollTo(0, 0);

    } catch (err) {
        loader.classList.remove('visible');
        markdownEl.innerHTML = `
            <div style="text-align:center; padding: 60px 20px;">
                <div style="font-size: 3rem; margin-bottom: 16px;">📄</div>
                <h2 style="color: var(--text-primary); margin-bottom: 12px;">Content Loading</h2>
                <p style="color: var(--text-secondary); max-width: 400px; margin: 0 auto 24px; line-height: 1.6;">
                    To view this content, please start a local server. Open a terminal in the 
                    <code>website</code> folder and run:
                </p>
                <pre style="display: inline-block; text-align: left; padding: 16px 24px; background: var(--bg-card); border-radius: 8px; border: 1px solid var(--border-color);">
<code>npx -y serve .</code></pre>
                <p style="color: var(--text-muted); margin-top: 16px; font-size: 0.82rem;">
                    Then open <strong>http://localhost:3000</strong> in your browser.
                </p>
            </div>
        `;
    }
}

function processCallouts(html) {
    // Transform GitHub-style alerts: > [!NOTE], > [!TIP], etc.
    const alertTypes = ['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION'];
    alertTypes.forEach(type => {
        const regex = new RegExp(
            `<blockquote>\\s*<p>\\[!${type}\\]\\s*<br>\\s*(.*?)</p>\\s*</blockquote>`,
            'gis'
        );
        html = html.replace(regex, (match, content) => {
            const icons = { NOTE: 'ℹ️', TIP: '💡', IMPORTANT: '⚡', WARNING: '⚠️', CAUTION: '🔴' };
            return `<div class="callout callout-${type.toLowerCase()}">
                <div class="callout-title">${icons[type]} ${type}</div>
                <p>${content}</p>
            </div>`;
        });

        // Also match single-line format
        const regexSimple = new RegExp(
            `<blockquote>\\s*<p>\\[!${type}\\]\\n(.*?)</p>\\s*</blockquote>`,
            'gis'
        );
        html = html.replace(regexSimple, (match, content) => {
            const icons = { NOTE: 'ℹ️', TIP: '💡', IMPORTANT: '⚡', WARNING: '⚠️', CAUTION: '🔴' };
            return `<div class="callout callout-${type.toLowerCase()}">
                <div class="callout-title">${icons[type]} ${type}</div>
                <p>${content}</p>
            </div>`;
        });
    });
    return html;
}

// ===================================
// OVERVIEW PAGE
// ===================================

function getOverviewHTML() {
    return `
        <h1>🚀 AI Product Manager — Zero to Top 1%</h1>
        <p style="font-size: 1.1rem; color: var(--text-secondary); margin-bottom: 32px; max-width: 650px;">
            Your complete, structured learning path to becoming an elite AI Product Manager — 
            built entirely from <strong style="color: var(--accent-secondary);">free resources</strong>.
        </p>

        <div class="stats-row">
            <div class="stat-card">
                <div class="stat-value">13</div>
                <div class="stat-label">Weeks</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">7</div>
                <div class="stat-label">Phases</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">29</div>
                <div class="stat-label">Free Videos</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">19</div>
                <div class="stat-label">Free Blogs</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">100+</div>
                <div class="stat-label">Glossary Terms</div>
            </div>
        </div>

        <h2 style="margin-top: 40px;">📚 Learning Path</h2>
        <p>Click any phase to dive into the detailed study guide with concepts, frameworks, resources, and assignments.</p>

        <div class="phase-cards">
            <div class="phase-card" data-target="phase1">
                <div class="phase-card-icon">📋</div>
                <div class="phase-card-title">Phase 1: PM Foundations</div>
                <div class="phase-card-desc">PRDs, metrics, RICE prioritization, roadmapping, stakeholder management — the 80% foundation.</div>
                <div class="phase-card-meta">
                    <span>3 assignments</span>
                    <span class="phase-card-badge">Week 1-2</span>
                </div>
            </div>
            <div class="phase-card" data-target="phase2">
                <div class="phase-card-icon">🧠</div>
                <div class="phase-card-title">Phase 2: AI/ML Literacy</div>
                <div class="phase-card-desc">LLMs, RAG, Agents, fine-tuning, cost/latency trade-offs, responsible AI — the 20% AI layer.</div>
                <div class="phase-card-meta">
                    <span>3 assignments</span>
                    <span class="phase-card-badge">Week 3-4</span>
                </div>
            </div>
            <div class="phase-card" data-target="phase3">
                <div class="phase-card-icon">🔬</div>
                <div class="phase-card-title">Phase 3: Evals & Probabilistic Thinking</div>
                <div class="phase-card-desc">The #1 competitive moat — evaluation frameworks, failure modes, monitoring, feedback loops.</div>
                <div class="phase-card-meta">
                    <span>3 assignments</span>
                    <span class="phase-card-badge">Week 5-6</span>
                </div>
            </div>
            <div class="phase-card" data-target="phase4">
                <div class="phase-card-icon">📊</div>
                <div class="phase-card-title">Phase 4: Case Studies & Product Sense</div>
                <div class="phase-card-desc">5 real-world case studies (Copilot, Perplexity, Duolingo) + product teardown framework.</div>
                <div class="phase-card-meta">
                    <span>3 assignments</span>
                    <span class="phase-card-badge">Week 7-8</span>
                </div>
            </div>
            <div class="phase-card" data-target="phase5">
                <div class="phase-card-icon">🔨</div>
                <div class="phase-card-title">Phase 5: Build & Ship</div>
                <div class="phase-card-desc">Build a real AI product — RAG chatbot, summarizer, or eval dashboard. Proof beats certificates.</div>
                <div class="phase-card-meta">
                    <span>1 project</span>
                    <span class="phase-card-badge">Week 9-10</span>
                </div>
            </div>
            <div class="phase-card" data-target="phase6">
                <div class="phase-card-icon">🎯</div>
                <div class="phase-card-title">Phase 6: Interview Preparation</div>
                <div class="phase-card-desc">4-pillar interview framework, practice questions, answer outlines, behavioral prep, mock interviews.</div>
                <div class="phase-card-meta">
                    <span>4 mock interviews</span>
                    <span class="phase-card-badge">Week 11-12</span>
                </div>
            </div>
            <div class="phase-card" data-target="phase7">
                <div class="phase-card-icon">💼</div>
                <div class="phase-card-title">Phase 7: Profile & Job Hunt</div>
                <div class="phase-card-desc">LinkedIn/resume optimization formulas, content strategy, job boards, direct outreach playbook.</div>
                <div class="phase-card-meta">
                    <span>Ongoing</span>
                    <span class="phase-card-badge">Week 13+</span>
                </div>
            </div>
        </div>

        <h2 style="margin-top: 48px;">⚡ The 80/20 Rule</h2>
        <table>
            <thead>
                <tr>
                    <th>Component</th>
                    <th>Weight</th>
                    <th>What It Means</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Core PM Skills</strong></td>
                    <td><strong>80%</strong></td>
                    <td>Problem framing, strategy, prioritization, stakeholder management, metrics</td>
                </tr>
                <tr>
                    <td><strong>AI-Specific Layer</strong></td>
                    <td><strong>20%</strong></td>
                    <td>LLM literacy, probabilistic thinking, evals, prompt design, responsible AI</td>
                </tr>
            </tbody>
        </table>

        <div class="callout callout-important" style="margin-top: 32px;">
            <div class="callout-title">⚡ IMPORTANT</div>
            <p>Most people fail because they jump straight into the AI 20% without mastering the PM 80%. This roadmap ensures you build both foundations in the right order.</p>
        </div>

        <h2 style="margin-top: 48px;">🔑 Daily Habits for Top 1%</h2>
        <table>
            <thead>
                <tr>
                    <th>Time</th>
                    <th>Activity</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Morning (30 min)</strong></td>
                    <td>Read one AI PM blog post or newsletter</td>
                </tr>
                <tr>
                    <td><strong>Afternoon (1 hr)</strong></td>
                    <td>Work through course material / build project</td>
                </tr>
                <tr>
                    <td><strong>Evening (30 min)</strong></td>
                    <td>Write a LinkedIn post or do a product teardown</td>
                </tr>
                <tr>
                    <td><strong>Weekly</strong></td>
                    <td>1 mock interview + 1 case study write-up</td>
                </tr>
            </tbody>
        </table>
    `;
}

function setupOverviewCards() {
    document.querySelectorAll('.phase-card').forEach(card => {
        card.addEventListener('click', () => {
            const target = card.dataset.target;
            if (target) loadPage(target);
        });
    });
}

// ===================================
// SEARCH
// ===================================

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchResults = document.getElementById('searchResults');
    let debounceTimer;

    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        const query = searchInput.value.trim();

        if (query.length < 2) {
            searchOverlay.classList.remove('visible');
            return;
        }

        debounceTimer = setTimeout(() => performSearch(query), 300);
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            searchOverlay.classList.remove('visible');
        }
    });

    // Close search on clicking outside
    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchInput.value = '';
            searchOverlay.classList.remove('visible');
        }
    });
}

async function performSearch(query) {
    const searchOverlay = document.getElementById('searchOverlay');
    const searchResults = document.getElementById('searchResults');

    // Preload all content for search
    await preloadAllContent();

    const results = [];
    const queryLower = query.toLowerCase();
    const pageNames = {
        phase1: 'Phase 1: PM Foundations',
        phase2: 'Phase 2: AI/ML Literacy',
        phase3: 'Phase 3: Evals & Probabilistic Thinking',
        phase4: 'Phase 4: Case Studies',
        phase5: 'Phase 5: Build & Ship',
        phase6: 'Phase 6: Interview Prep',
        phase7: 'Phase 7: Profile & Job Hunt',
        tools: 'Tools & AI Products',
        resources: 'Free Resources & Links',
        glossary: 'AI PM Glossary',
        tracker: 'Progress Tracker'
    };

    Object.entries(allContent).forEach(([page, content]) => {
        const lines = content.split('\n');
        lines.forEach((line, idx) => {
            if (line.toLowerCase().includes(queryLower)) {
                // Find the nearest heading above this line
                let heading = pageNames[page] || page;
                for (let i = idx; i >= 0; i--) {
                    if (lines[i].startsWith('#')) {
                        heading = lines[i].replace(/^#+\s*/, '');
                        break;
                    }
                }

                // Extract context around the match
                const cleanLine = line.replace(/[|#*`\-\[\]]/g, '').trim();
                if (cleanLine.length > 10) {
                    results.push({
                        page,
                        heading,
                        context: cleanLine.substring(0, 200),
                        source: pageNames[page] || page
                    });
                }
            }
        });
    });

    // Deduplicate and limit
    const uniqueResults = results.slice(0, 20);

    if (uniqueResults.length === 0) {
        searchResults.innerHTML = `
            <div style="text-align: center; padding: 60px; color: var(--text-muted);">
                <div style="font-size: 2rem; margin-bottom: 12px;">🔍</div>
                <p>No results found for "<strong>${query}</strong>"</p>
            </div>
        `;
    } else {
        searchResults.innerHTML = `
            <p style="color: var(--text-muted); margin-bottom: 16px; font-size: 0.82rem;">
                ${uniqueResults.length} results for "<strong style="color: var(--text-primary);">${query}</strong>"
            </p>
            ${uniqueResults.map(r => `
                <div class="search-result-item" data-page="${r.page}">
                    <div class="search-result-title">${highlightMatch(r.heading, query)}</div>
                    <div class="search-result-context">${highlightMatch(r.context, query)}</div>
                    <div class="search-result-source">📄 ${r.source}</div>
                </div>
            `).join('')}
        `;

        // Attach click handlers
        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                loadPage(item.dataset.page);
                document.getElementById('searchInput').value = '';
                searchOverlay.classList.remove('visible');
            });
        });
    }

    searchOverlay.classList.add('visible');
}

function highlightMatch(text, query) {
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<mark style="background: rgba(124,92,255,0.3); color: var(--text-primary); padding: 0 2px; border-radius: 2px;">$1</mark>');
}

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function preloadAllContent() {
    const promises = Object.entries(PAGE_FILES).map(async ([page, file]) => {
        if (!file || allContent[page]) return;
        try {
            const response = await fetch(file);
            if (response.ok) {
                allContent[page] = await response.text();
            }
        } catch (e) {
            // silently fail
        }
    });
    await Promise.all(promises);
}

// ===================================
// THEME
// ===================================

function setupThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem('aipm-theme');
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
        updateThemeIcon(saved);
    }

    toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('aipm-theme', next);
        updateThemeIcon(next);
    });
}

function updateThemeIcon(theme) {
    document.querySelector('.theme-icon').textContent = theme === 'dark' ? '🌙' : '☀️';
}

// ===================================
// SIDEBAR (Mobile)
// ===================================

function setupSidebar() {
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebarClose');

    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    sidebarClose.addEventListener('click', () => {
        sidebar.classList.remove('open');
    });
}

// ===================================
// PROGRESS TRACKING
// ===================================

function updateProgress() {
    const completed = JSON.parse(localStorage.getItem('aipm-completed') || '[]');
    const total = 7;
    const count = completed.length;
    const percent = Math.round((count / total) * 100);

    document.getElementById('progressPercent').textContent = `${percent}%`;
    document.getElementById('progressDetail').textContent = `${count} / ${total} phases`;

    const ring = document.getElementById('progressRing');
    const circumference = 2 * Math.PI * 34; // r=34
    const offset = circumference - (percent / 100) * circumference;
    ring.style.strokeDashoffset = offset;
}

function togglePhaseComplete(phase) {
    let completed = JSON.parse(localStorage.getItem('aipm-completed') || '[]');
    const idx = completed.indexOf(phase);
    if (idx >= 0) {
        completed.splice(idx, 1);
    } else {
        completed.push(phase);
    }
    localStorage.setItem('aipm-completed', JSON.stringify(completed));
    updateProgress();
}
