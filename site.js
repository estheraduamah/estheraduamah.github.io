// name=site.js
/* ============================================================
   ESTHER ADUAMAH - SHARED SITE INTERACTIONS (site.js)
   ============================================================ */

// 1. LIVE CLOCK & DATE (index.html & blog.html)
function updateDateline() {
  const timeEl = document.getElementById("live-time");
  const dateEl = document.getElementById("live-date");
  if (!timeEl || !dateEl) return;

  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  timeEl.textContent = `${hours}:${minutes}${ampm}`;

  const dateOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  dateEl.textContent = now
    .toLocaleDateString("en-US", dateOptions)
    .toUpperCase();
}
updateDateline();
setInterval(updateDateline, 1000);

// 2. CLIPBOARD EMAIL COPY
function copyEmail(triggerBtn) {
  const address = "estheraduamah1@gmail.com";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(address).catch(() => {});
  } else {
    const tempInput = document.createElement("input");
    tempInput.value = address;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }

  if (triggerBtn) {
    const tooltip = triggerBtn.querySelector(".copy-tooltip");
    if (tooltip) {
      tooltip.classList.add("visible");
      clearTimeout(triggerBtn._copyTimer);
      triggerBtn._copyTimer = setTimeout(() => {
        tooltip.classList.remove("visible");
      }, 1900);
    }
  }
}

// Helper to build reliable deep-links (works natively via #:~:text= AND via ?highlight= fallback)
function buildEvidenceHref(page, chapterId, matchText) {
  const encoded = encodeURIComponent(matchText);
  return `${page}?highlight=${encoded}#${chapterId}:~:text=${encoded}`;
}

// 3. SECOND HEADER: SIX INTERACTIVE PORTFOLIO QUESTIONS + HOVER/CLICK POPOVER (index.html)
const PORTFOLIO_QUESTIONS = [
  {
    question:
      "How can intelligent systems help people navigate complex decisions without gradually replacing the judgment they are meant to support?",
    answer:
      "I am interested in the boundary between assistance and dependence. While working with older adults navigating patient portals, I saw how easily a helpful AI system could become another thing demanding attention, or quietly take over a decision. I want to understand how technology can make people more capable while keeping them informed, involved, and in control.",
    links: [
      {
        projectTitle: "“Should I Use This or My Mind?”",
        sectionLabel: "01 / Cognitive Scaffolding & Human Autonomy",
        sentence:
          "Instead of taking over decision-making, the wearable, multi-modal AI assistant surfaces lightweight, glanceable context from audio and visual streams, strengthening situational awareness while keeping attention and final judgment anchored with the user.",
        href: buildEvidenceHref(
          "should-i-use-this.html",
          "chapter-01",
          "Instead of taking over decision-making, the wearable, multi-modal AI assistant surfaces lightweight, glanceable context from audio and visual streams, strengthening situational awareness while keeping attention and final judgment anchored with the user."
        )
      },
      {
        projectTitle: "Justice Chamber",
        sectionLabel: "01 / Designing Deliberation Around Competing AI Perspectives",
        sentence:
          "Rather than collapsing the agents into a single verdict, the team organized five competing philosophical perspectives into an interactive deliberation space that is designed to keep human reasoning central and is designed to encourage examination of supporting evidence.",
        href: buildEvidenceHref(
          "justice-chamber.html",
          "chapter-01",
          "Rather than collapsing the agents into a single verdict, the team organized five competing philosophical perspectives into an interactive deliberation space that is designed to keep human reasoning central and is designed to encourage examination of supporting evidence."
        )
      }
    ]
  },
  {
    question:
      "How can we design technologies around the environments, routines, and everyday constraints that shape how people actually live and work?",
    answer:
      "Some of the most important things I have learned through design research have come from realizing that our initial assumptions about people were wrong. In Holo-Kitchen, a food truck owner could not sketch his own workspace from memory because he rarely worked inside it, which shifted our entire direction. In Massachusetts, spatial data showed that high-risk neighborhoods already had local pharmacies, pointing toward offline support instead of another app. I want to treat the context around a technology as part of the design problem itself.",
    links: [
      {
        projectTitle: "Holo-Kitchen",
        sectionLabel: "02 / From Surface Personas to Shared Spatial Negotiation",
        sentence:
          "When we asked a seasoned, engineering-minded owner to sketch his truck’s interior workflow, he paused and asked, “Can I just send you a photo?”",
        href: buildEvidenceHref(
          "holo-kitchen.html",
          "chapter-02",
          "When we asked a seasoned, engineering-minded owner to sketch his truck’s interior workflow, he paused and asked, “Can I just send you a photo?”"
        )
      },
      {
        projectTitle: "Bridging the Digital & Cardiovascular Divide in Massachusetts",
        sectionLabel: "04 / From Spatial Findings to a Proposed Pharmacy Bridge",
        sentence:
          "Because high-risk tracts are served by existing neighborhood pharmacies rather than empty pharmacy deserts, I proposed The Pharmacy Bridge as an offline pharmacy workflow designed to support medication access and refill continuity without requiring home internet.",
        href: buildEvidenceHref(
          "geospatial-redlining.html",
          "chapter-04",
          "Because high-risk tracts are served by existing neighborhood pharmacies rather than empty pharmacy deserts, I proposed The Pharmacy Bridge as an offline pharmacy workflow designed to support medication access and refill continuity without requiring home internet."
        )
      }
    ]
  },
  {
    question:
      "How can people meaningfully evaluate technical or AI-generated conclusions when the reasoning and data behind them have real limits?",
    answer:
      "I am interested in what it actually takes for someone to trust a system rather than simply accept its output. Working on Justice Chamber made me think about how interfaces shape the way people engage with competing arguments, while my oncology research showed me how important it is to be honest about statistical limits. I want to build systems that make it easier to question conclusions, inspect evidence, and form independent judgments.",
    links: [
      {
        projectTitle: "Justice Chamber",
        sectionLabel: "03 / What Usability Testing Suggested and What It Did Not",
        sentence:
          "These sessions pointed to promising patterns of engagement with competing arguments, but small-scale exhibit testing was not designed to prove that the interface eliminates automation bias or improves decision quality across broader settings.",
        href: buildEvidenceHref(
          "justice-chamber.html",
          "chapter-03",
          "These sessions pointed to promising patterns of engagement with competing arguments, but small-scale exhibit testing was not designed to prove that the interface eliminates automation bias or improves decision quality across broader settings."
        )
      },
      {
        projectTitle: "Integrating Clinical Radiomics & Spatial Transcriptomics",
        sectionLabel: "03 / Findings, Effect Sizes, and Statistical Limits",
        sentence:
          "Lower mammographic density was retained by the model but was not statistically significant after FDR correction (OR = 0.587, q = 0.681).",
        href: buildEvidenceHref(
          "radiomics-spatial.html",
          "chapter-03",
          "Lower mammographic density was retained by the model but was not statistically significant after FDR correction (OR = 0.587, q = 0.681)."
        )
      }
    ]
  },
  {
    question:
      "What can we uncover about health and disease when we connect clinical data with biological or neighborhood-level patterns?",
    answer:
      "My research at Karolinska made me interested in the gap between what clinical imaging can reveal and what is happening at the cellular level. In my Massachusetts work, I asked a parallel question at the population scale: how do neighborhood broadband and socioeconomic conditions intersect with cardiovascular care? I am drawn to computational approaches that connect different scales of data while staying honest about what the numbers can and cannot prove.",
    links: [
      {
        projectTitle: "Integrating Clinical Radiomics & Spatial Transcriptomics",
        sectionLabel: "02 / A Two-Arm Radiomics and Spatial Transcriptomics Workflow",
        sentence:
          "No single public dataset contained matched pre-operative MRI radiomics, clinical pathology, and spatial transcriptomics from the same patients, so I developed a two-arm computational strategy.",
        href: buildEvidenceHref(
          "radiomics-spatial.html",
          "chapter-02",
          "No single public dataset contained matched pre-operative MRI radiomics, clinical pathology, and spatial transcriptomics from the same patients, so I developed a two-arm computational strategy."
        )
      },
      {
        projectTitle: "Bridging the Digital & Cardiovascular Divide in Massachusetts",
        sectionLabel: "03 / Age Confounding and Priority Pharmacy Clusters",
        sentence:
          "Controlling for age and socioeconomic covariates increased model explanatory power more than eighty-fold to R² = 0.573, revealing that each +1 SD increase in digital exclusion is independently associated with +1.10 percentage points higher blood pressure medication prevalence.",
        href: buildEvidenceHref(
          "geospatial-redlining.html",
          "chapter-03",
          "Controlling for age and socioeconomic covariates increased model explanatory power more than eighty-fold"
        )
      }
    ]
  },
  {
    question:
      "What happens when high-accuracy software meets the messy physical constraints of real bodies and everyday environments?",
    answer:
      "Building assistive hardware taught me that a strong algorithm is only half the problem. On Cyberflex, our machine learning model predicted hand gestures accurately in software, yet open-loop motors still limited how reliably the prosthetic moved on Demo Day. Across both prosthetics and wearable AI, I am interested in how sensing, intelligence, and physical execution have to be engineered together around real human constraints.",
    links: [
      {
        projectTitle: "Cyberflex: sEMG-Controlled Prosthetic Arm",
        sectionLabel: "03 / Hardware-Software Integration and Demo Day Lessons",
        sentence:
          "Switching from servo motors to open-loop DC motors revealed that high-accuracy algorithmic predictions still fail in the physical world if the underlying hardware lacks precise feedback control.",
        href: buildEvidenceHref(
          "cyberflex.html",
          "chapter-03",
          "Switching from servo motors to open-loop DC motors revealed that high-accuracy algorithmic predictions still fail in the physical world if the underlying hardware lacks precise feedback control."
        )
      },
      {
        projectTitle: "“Should I Use This or My Mind?”",
        sectionLabel: "03 / Real-World Multi-Modal Sensing & Constraints",
        sentence:
          "Designing a wearable, multi-modal interface prioritizes hands-free accessibility and real-world usability for people navigating dynamic, everyday environments outside a desktop screen.",
        href: buildEvidenceHref(
          "should-i-use-this.html",
          "chapter-03",
          "Designing a wearable, multi-modal interface prioritizes hands-free accessibility and real-world usability for people navigating dynamic, everyday environments outside a desktop screen."
        )
      }
    ]
  },
  {
    question:
      "When should an intelligent system step in, when should it stay quiet, and how can we design for that difference?",
    answer:
      "I keep coming back to the idea that better technology does not necessarily mean more technology. In our wearable research, I became interested in when a prompt actually helps someone and when it interrupts a task they could have completed independently. I want to explore how systems can recognize uncertainty, adapt to context, and give people room to rely on their own abilities.",
    links: [
      {
        projectTitle: "“Should I Use This or My Mind?”",
        sectionLabel: "02 / Calibrated Intervention & Fading Friction",
        sentence:
          "Calibrating when the wearable assistant intervenes versus when it stays silent ensures that multi-modal prompts act as timely scaffolding rather than a constant cognitive crutch.",
        href: buildEvidenceHref(
          "should-i-use-this.html",
          "chapter-02",
          "Calibrating when the wearable assistant intervenes versus when it stays silent ensures that multi-modal prompts act as timely scaffolding rather than a constant cognitive crutch."
        )
      },
      {
        projectTitle: "Justice Chamber",
        sectionLabel: "02 / Deliberate Friction and Source Traceability",
        sentence:
          "Deliberate structural friction in the interface requires participants to examine supporting arguments and competing perspectives before finalizing a position, while linking each claim to its underlying source material so users can inspect where an argument comes from.",
        href: buildEvidenceHref(
          "justice-chamber.html",
          "chapter-02",
          "Deliberate structural friction in the interface requires participants to examine supporting arguments and competing perspectives before finalizing a position, while linking each claim to its underlying source material so users can inspect where an argument comes from."
        )
      }
    ]
  }
];

const QUESTIONS_PER_PAGE = 3;
let currentQuestionPage = 0;
let activeQuestionIndex = null;
let isQuestionRibbonHovered = false;
let popoverCloseTimer = null;
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/+-=*#?";

function scrambleText(el, targetText, duration = 640) {
  if (el._scrambleRaf) {
    cancelAnimationFrame(el._scrambleRaf);
  }
  const startTime = performance.now();
  const length = targetText.length;
  let lastStep = -1;

  function frame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const revealedCount = Math.floor(Math.pow(progress, 1.15) * length);
    const step = Math.floor(elapsed / 32);

    if (step !== lastStep || progress >= 1) {
      lastStep = step;
      let output = "";
      for (let i = 0; i < length; i++) {
        const ch = targetText[i];
        if (ch === " " || ch === "?" || ch === "." || ch === "," || ch === "’" || ch === "'") {
          output += ch;
        } else if (i < revealedCount) {
          output += ch;
        } else if (progress < 0.25 || i < revealedCount + 10) {
          output += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        } else {
          output += ch;
        }
      }
      el.textContent = output;
    }

    if (progress < 1) {
      el._scrambleRaf = requestAnimationFrame(frame);
    } else {
      el.textContent = targetText;
      el._scrambleRaf = null;
    }
  }

  el._scrambleRaf = requestAnimationFrame(frame);
}

function openQuestionPopover(questionIdx, fromHover = false) {
  clearTimeout(popoverCloseTimer);
  const popover = document.getElementById("question-popover");
  const titleEl = document.getElementById("question-popover-title");
  const answerEl = document.getElementById("question-popover-answer");
  const linksEl = document.getElementById("question-popover-links");
  if (!popover || !titleEl || !answerEl || !linksEl) return;

  if (!fromHover && activeQuestionIndex === questionIdx && !popover.hidden) {
    closeQuestionPopover();
    return;
  }

  const item = PORTFOLIO_QUESTIONS[questionIdx];
  if (!item) return;

  activeQuestionIndex = questionIdx;
  titleEl.textContent = item.question;
  answerEl.textContent = item.answer;

  linksEl.innerHTML = item.links
    .map(
      (lnk, idx) => `
      <a href="${lnk.href}" class="question-evidence-card">
        <div class="question-evidence-meta">
          <span class="question-evidence-tag">Project ${idx === 0 ? "A" : "B"}</span>
          <span class="question-evidence-project">${lnk.projectTitle} &middot; <em>${lnk.sectionLabel}</em></span>
        </div>
        <p class="question-evidence-quote">&ldquo;${lnk.sentence}&rdquo;</p>
      </a>
    `
    )
    .join("");

  popover.hidden = false;
  updateActiveQuestionStyles();
}

function scheduleCloseQuestionPopover() {
  clearTimeout(popoverCloseTimer);
  popoverCloseTimer = setTimeout(() => {
    closeQuestionPopover();
  }, 180);
}

function closeQuestionPopover() {
  clearTimeout(popoverCloseTimer);
  const popover = document.getElementById("question-popover");
  if (popover) popover.hidden = true;
  activeQuestionIndex = null;
  updateActiveQuestionStyles();
}

function updateActiveQuestionStyles() {
  const buttons = document.querySelectorAll("#questions-list .question-link");
  buttons.forEach((btn) => {
    const qIdx = Number(btn.dataset.questionIndex);
    if (activeQuestionIndex !== null && qIdx === activeQuestionIndex) {
      btn.classList.add("active-question");
    } else {
      btn.classList.remove("active-question");
    }
  });
}

function renderQuestionBatch(pageIndex, animate = false) {
  const listEl = document.getElementById("questions-list");
  const dotsContainer = document.getElementById("questions-cycle-dots");
  if (!listEl || !dotsContainer) return;

  const totalPages = Math.ceil(PORTFOLIO_QUESTIONS.length / QUESTIONS_PER_PAGE);
  currentQuestionPage = (pageIndex + totalPages) % totalPages;
  const startIdx = currentQuestionPage * QUESTIONS_PER_PAGE;
  const buttons = listEl.querySelectorAll(".question-link");

  buttons.forEach((btn, slotIdx) => {
    const qIdx = startIdx + slotIdx;
    const item = PORTFOLIO_QUESTIONS[qIdx];
    if (!item) {
      btn.style.display = "none";
      return;
    }
    btn.style.display = "inline-block";
    btn.dataset.questionIndex = String(qIdx);
    btn.onmouseenter = () => openQuestionPopover(qIdx, true);
    btn.onfocus = () => openQuestionPopover(qIdx, true);
    btn.onclick = () => openQuestionPopover(qIdx, false);

    if (animate) {
      setTimeout(() => scrambleText(btn, item.question, 620), slotIdx * 65);
    } else {
      btn.textContent = item.question;
    }
  });

  updateActiveQuestionStyles();

  dotsContainer.innerHTML = Array.from({ length: totalPages })
    .map(
      (_, idx) =>
        `<button type="button" class="cycle-dot ${idx === currentQuestionPage ? "active" : ""}" aria-label="Question set ${idx + 1}" onclick="renderQuestionBatch(${idx}, true)"></button>`
    )
    .join("");
}

(function initQuestionsRibbon() {
  const questionsRibbon = document.getElementById("questions-ribbon");
  if (!questionsRibbon) return;

  questionsRibbon.addEventListener("mouseenter", () => {
    isQuestionRibbonHovered = true;
    clearTimeout(popoverCloseTimer);
  });
  questionsRibbon.addEventListener("mouseleave", () => {
    isQuestionRibbonHovered = false;
    scheduleCloseQuestionPopover();
  });

  document.addEventListener("click", (e) => {
    const popover = document.getElementById("question-popover");
    if (popover && !popover.hidden && !questionsRibbon.contains(e.target)) {
      closeQuestionPopover();
    }
  });

  renderQuestionBatch(0, false);
  setInterval(() => {
    const popover = document.getElementById("question-popover");
    const isPopoverOpen = popover && !popover.hidden;
    if (!isQuestionRibbonHovered && !isPopoverOpen) {
      renderQuestionBatch(currentQuestionPage + 1, true);
    }
  }, 60000);
})();

// 4. PUBLICATIONS MODAL (index.html)
function openPubModal() {
  const pubModal = document.getElementById("pub-modal");
  if (pubModal) pubModal.classList.add("open");
}

function closePubModal() {
  const pubModal = document.getElementById("pub-modal");
  if (pubModal) pubModal.classList.remove("open");
}

(function initModalAndShortcuts() {
  const pubModal = document.getElementById("pub-modal");
  if (pubModal) {
    pubModal.addEventListener("click", (e) => {
      if (e.target === pubModal) closePubModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const popover = document.getElementById("question-popover");
      if (popover && !popover.hidden) {
        closeQuestionPopover();
      } else if (pubModal && pubModal.classList.contains("open")) {
        closePubModal();
      } else if (document.body.classList.contains("case-page-body")) {
        window.location.href = "index.html";
      }
    } else if (document.body.classList.contains("case-page-body")) {
      if (e.key === "ArrowLeft") {
        const prev = document.querySelector(".case-arrow.prev");
        if (prev) window.location.href = prev.getAttribute("href");
      } else if (e.key === "ArrowRight") {
        const next = document.querySelector(".case-arrow.next");
        if (next) window.location.href = next.getAttribute("href");
      }
    }
  });
})();

// 5. READING PROGRESS BAR ON STANDALONE PROJECT PAGES
(function initCaseProgressBar() {
  const fill = document.getElementById("case-progress-fill");
  if (!fill) return;

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    fill.style.width = `${pct}%`;
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
})();

// 6. BLOG CATEGORY FILTERING (blog.html)
function filterBlogPosts(category, btnEl) {
  const buttons = document.querySelectorAll(".blog-filter-btn");
  buttons.forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  // Switch lead essay by active tab
  const leadArticles = document.querySelectorAll("[data-tab-lead]");
  leadArticles.forEach((article) => {
    article.style.display =
      article.getAttribute("data-tab-lead") === category ? "" : "none";
  });

  // Filter story cards
  const storyCards = document.querySelectorAll("[data-category]");
  storyCards.forEach((card) => {
    if (category === "all" || card.getAttribute("data-category") === category) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });

  // Filter Reading & Reference Shelf
  const shelfItems = document.querySelectorAll("[data-shelf-category]");
  shelfItems.forEach((item) => {
    if (
      category === "all" ||
      item.getAttribute("data-shelf-category") === category
    ) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
}

// 7. DEEP-LINK TEXT FRAGMENT HIGHLIGHTER (?highlight=... & #:~:text=...)
(function initTextFragmentHighlight() {
  const params = new URLSearchParams(window.location.search);
  let startText = params.get("highlight") ? params.get("highlight").trim() : "";

  if (!startText) {
    const hash = window.location.hash || "";
    const match = hash.match(/:~:text=([^&]+)/);
    if (match) {
      startText = decodeURIComponent(match[1].replace(/\+/g, " ")).split(",")[0].trim();
    }
  }

  if (!startText) return;

  function highlightMatch() {
    const containers = document.querySelectorAll(
      ".case-narrative p, .chapter-body p, .chapter-body li, .blog-body p"
    );

    for (const el of containers) {
      if (!el.textContent.includes(startText)) continue;

      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const idx = node.nodeValue.indexOf(startText);
        if (idx !== -1) {
          const range = document.createRange();
          range.setStart(node, idx);
          range.setEnd(node, Math.min(node.nodeValue.length, idx + startText.length));
          const mark = document.createElement("mark");
          mark.className = "text-fragment-highlight";
          range.surroundContents(mark);
          setTimeout(() => {
            mark.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 150);
          return;
        }
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", highlightMatch);
  } else {
    highlightMatch();
  }
})();