/* ============================================================
   ESTHER ADUAMAH — SHARED SITE INTERACTIONS (site.js)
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
    question: "How can we make technology more intelligent without making humans less autonomous?",
    answer:
      "Intelligence in a tool should sharpen human judgment rather than bypass it. Designing for autonomy means surfacing context, uncertainty, and structured alternatives at the right moment so the person remains the active decision-maker.",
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
        projectTitle: "Cyberflex: sEMG-Controlled Prosthetic Arm",
        sectionLabel: "01 / Bridging Biosignals and Real-Time Machine Learning",
        sentence:
          "By building an adaptable data collection and real-time gesture prediction pipeline around live sEMG signals, we enabled the software to classify natural hand gestures with high accuracy while allowing new users to calibrate the model to their own muscle anatomy.",
        href: buildEvidenceHref(
          "cyberflex.html",
          "chapter-01",
          "By building an adaptable data collection and real-time gesture prediction pipeline around live sEMG signals, we enabled the software to classify natural hand gestures with high accuracy while allowing new users to calibrate the model to their own muscle anatomy."
        )
      }
    ]
  },
  {
    question:
      "Which design choices, such as deliberate friction and fading scaffolding, help AI support human reasoning rather than replace it?",
    answer:
      "Frictionless AI often encourages cognitive offloading, whereas intentional structure (prompting users to weigh evidence, question assumptions, or step through reasoning) turns an assistant into a thinking partner.",
    links: [
      {
        projectTitle: "Justice Chamber",
        sectionLabel: "02 / Deliberate Structural Friction",
        sentence:
          "Deliberate structural friction in the interface requires users to examine supporting evidence and counterarguments before finalizing a position, turning legal preparation into active reasoning rather than passive consumption.",
        href: buildEvidenceHref(
          "justice-chamber.html",
          "chapter-02",
          "Deliberate structural friction in the interface requires users to examine supporting evidence and counterarguments before finalizing a position, turning legal preparation into active reasoning rather than passive consumption."
        )
      },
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
      }
    ]
  },
  {
    question:
      "How can technology help people and clinicians better understand health signals and detect risks while intervention is still early?",
    answer:
      "Raw clinical and imaging records hold critical patterns, but noise, missing entries, and unstratified variables often obscure early risk indicators. Rigorous feature extraction and cohort stratification turn messy medical records into interpretable signals.",
    links: [
      {
        projectTitle: "Integrating Clinical Radiomics & Spatial Transcriptomics",
        sectionLabel: "01 / The Clinical Challenge",
        sentence:
          "Mammographic density reflects the proportion of fibroglandular tissue relative to fat, and elevated density both masks lesions on screening and independently raises cancer risk.",
        href: buildEvidenceHref(
          "radiomics-spatial.html",
          "chapter-01",
          "Mammographic density reflects the proportion of fibroglandular tissue relative to fat, and elevated density both masks lesions on screening and independently raises cancer risk."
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
      "How do people understand, trust, and collaborate with intelligent systems when errors carry real consequences?",
    answer:
      "Calibrated trust requires traceability. Users should never have to take an output on faith; systems earn trust when every claim, classification, or physical actuation can be audited back to concrete evidence.",
    links: [
      {
        projectTitle: "Integrating Clinical Radiomics & Spatial Transcriptomics",
        sectionLabel: "02 / Bridging Cohort-Scale Radiomics and Spatial Biology",
        sentence:
          "On the clinical-imaging side, the LASSO model integrated nine predictors across 922 patients with five-fold stratified cross-validation and Benjamini-Hochberg FDR correction.",
        href: buildEvidenceHref(
          "radiomics-spatial.html",
          "chapter-02",
          "On the clinical-imaging side, the LASSO model integrated nine predictors across 922 patients with five-fold stratified cross-validation and Benjamini-Hochberg FDR correction."
        )
      },
      {
        projectTitle: "Cyberflex: sEMG-Controlled Prosthetic Arm",
        sectionLabel: "03 / Hardware-Software Integration & Demo Day Lessons",
        sentence:
          "Switching from servo motors to open-loop DC motors revealed that high-accuracy algorithmic predictions still fail in the physical world if the underlying hardware lacks precise feedback control.",
        href: buildEvidenceHref(
          "cyberflex.html",
          "chapter-03",
          "Switching from servo motors to open-loop DC motors revealed that high-accuracy algorithmic predictions still fail in the physical world if the underlying hardware lacks precise feedback control."
        )
      }
    ]
  },
  {
    question:
      "How do we design technologies and products around real human workflows, safety constraints, and shared habit-building?",
    answer:
      "Solutions engineered in isolation fail when they ignore the realities of busy users, safety edge cases, and behavioral habits. Iterative interviewing, storyboard testing, and rapid prototyping uncover what people actually need in high-pressure environments.",
    links: [
      {
        projectTitle: "Holo-Kitchen",
        sectionLabel: "02 / Pivoting From Surface Personas to Spatial Co-Design",
        sentence:
          "Remapping operators across attribute spectrums, 2×2 matrices, and personality traits showed that financial flexibility and physical presence in the truck mattered far more than tenure, so we reframed our archetypes around Efficient Earl and Money-Maker Mark.",
        href: buildEvidenceHref(
          "holo-kitchen.html",
          "chapter-02",
          "Remapping operators across attribute spectrums"
        )
      },
      {
        projectTitle: "Bridging the Digital & Cardiovascular Divide in Massachusetts",
        sectionLabel: "04 / Translating Spatial Insights Into The Pharmacy Bridge",
        sentence:
          "Because high-risk tracts are served by existing neighborhood pharmacies rather than empty pharmacy deserts, I designed The Pharmacy Bridge to place automation behind the pharmacy counter while keeping patient interaction human-centered and offline.",
        href: buildEvidenceHref(
          "geospatial-redlining.html",
          "chapter-04",
          "Because high-risk tracts are served by existing neighborhood pharmacies rather than empty pharmacy deserts, I designed The Pharmacy Bridge to place automation behind the pharmacy counter while keeping patient interaction human-centered and offline."
        )
      }
    ]
  },
  {
    question:
      "How do historical systems and structural policies shape unequal outcomes today, and how can data make those patterns visible?",
    answer:
      "Inequities embedded in historical policies and infrastructure rarely disappear on their own. Combining historical records with spatial and quantitative analysis makes hidden structural patterns visible so communities and policymakers can address them directly.",
    links: [
      {
        projectTitle: "Bridging the Digital & Cardiovascular Divide in Massachusetts",
        sectionLabel: "03 / Uncovering Age Confounding and Priority Pharmacy Clusters",
        sentence:
          "Controlling for age and socioeconomic covariates increased model explanatory power more than eighty-fold to R2 = 0.573, revealing that each +1 SD increase in digital exclusion is independently associated with +1.10 percentage points higher blood pressure medication prevalence (95% CI: +0.48 to +1.73, p = 0.001), an effect that remained positive and statistically robust even when comparing tracts within the same county (Model 3 R2 = 0.592).",
        href: buildEvidenceHref(
          "geospatial-redlining.html",
          "chapter-03",
          "Controlling for age and socioeconomic covariates increased model explanatory power more than eighty-fold"
        )
      },
      {
        projectTitle: "Integrating Clinical Radiomics & Spatial Transcriptomics",
        sectionLabel: "03 / Key Findings: Subtype Prediction and Stromal Enrichment",
        sentence:
          "Across patient tumors, High-MD transcriptional programs localized to stromal regions and accumulated in fibroblast and myofibroblast populations adjacent to tumor margins, implicating microenvironmental matrix remodeling in tissue pre-conditioning.",
        href: buildEvidenceHref(
          "radiomics-spatial.html",
          "chapter-03",
          "Across patient tumors, High-MD transcriptional programs localized to stromal regions and accumulated in fibroblast and myofibroblast populations adjacent to tumor margins, implicating microenvironmental matrix remodeling in tissue pre-conditioning."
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