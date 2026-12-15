/* ============================================================
   ESTHER ADUAMAH — SHARED SITE INTERACTIONS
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

// 3. SECOND HEADER: SIX INTERACTIVE PORTFOLIO QUESTIONS + HOVER/CLICK POPOVER (index.html)
const PORTFOLIO_QUESTIONS = [
  {
    question: "How can we make technology more intelligent without making humans less autonomous?",
    answer:
      "Intelligence in a tool should sharpen human judgment rather than bypass it. Designing for autonomy means surfacing context, uncertainty, and structured alternatives at the right moment so the person remains the active decision-maker.",
    links: [
      {
        projectTitle: "A Wearable, Multi-Modal AI Assistant",
        sectionLabel: "01 / Cognitive Scaffolding & Human Autonomy",
        sentence:
          "Instead of taking over decision-making, the wearable, multi-modal AI assistant surfaces lightweight, glanceable context from audio and visual streams, strengthening situational awareness while keeping attention and final judgment anchored with the user.",
        href:
          "should-i-use-this.html#:~:text=Instead%20of%20taking%20over%20decision-making%2C%20the%20wearable%2C%20multi-modal%20AI%20assistant%20surfaces%20lightweight%2C%20glanceable%20context%20from%20audio%20and%20visual%20streams%2C%20strengthening%20situational%20awareness%20while%20keeping%20attention%20and%20final%20judgment%20anchored%20with%20the%20user."
      },
      {
        projectTitle: "Justice Chamber",
        sectionLabel: "01 / Active Deliberation Over Automated Verdicts",
        sentence:
          "By organizing competing case arguments and precedents into an interactive deliberation space rather than outputting a single verdict, the system preserves human reasoning and prevents passive reliance on automated summaries.",
        href:
          "justice-chamber.html#:~:text=By%20organizing%20competing%20case%20arguments%20and%20precedents%20into%20an%20interactive%20deliberation%20space%20rather%20than%20outputting%20a%20single%20verdict%2C%20the%20system%20preserves%20human%20reasoning%20and%20prevents%20passive%20reliance%20on%20automated%20summaries."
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
        href:
          "justice-chamber.html#:~:text=Deliberate%20structural%20friction%20in%20the%20interface%20requires%20users%20to%20examine%20supporting%20evidence%20and%20counterarguments%20before%20finalizing%20a%20position%2C%20turning%20legal%20preparation%20into%20active%20reasoning%20rather%20than%20passive%20consumption."
      },
      {
        projectTitle: "A Wearable, Multi-Modal AI Assistant",
        sectionLabel: "02 / Calibrated Intervention & Fading Friction",
        sentence:
          "Calibrating when the wearable assistant intervenes versus when it stays silent ensures that multi-modal prompts act as timely scaffolding rather than a constant cognitive crutch.",
        href:
          "should-i-use-this.html#:~:text=Calibrating%20when%20the%20wearable%20assistant%20intervenes%20versus%20when%20it%20stays%20silent%20ensures%20that%20multi-modal%20prompts%20act%20as%20timely%20scaffolding%20rather%20than%20a%20constant%20cognitive%20crutch."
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
        sectionLabel: "01 / Defensive Data Hygiene & Cohort Stratification",
        sentence:
          "By cleaning 18 clinical and biomarker variables across 923 breast cancer patients and stratifying cohorts by breast density and menopausal status, this pipeline isolates structural patterns in tumor markers (ER, PR, HER2, TNBC) to support earlier, data-driven risk modeling via LASSO and SVM.",
        href:
          "radiomics-spatial.html#:~:text=By%20cleaning%2018%20clinical%20and%20biomarker%20variables%20across%20923%20breast%20cancer%20patients%20and%20stratifying%20cohorts%20by%20breast%20density%20and%20menopausal%20status%2C%20this%20pipeline%20isolates%20structural%20patterns%20in%20tumor%20markers%20(ER%2C%20PR%2C%20HER2%2C%20TNBC)%20to%20support%20earlier%2C%20data-driven%20risk%20modeling%20via%20LASSO%20and%20SVM."
      },
      {
        projectTitle: "A Wearable, Multi-Modal AI Assistant",
        sectionLabel: "03 / Real-World Multi-Modal Sensing & Constraints",
        sentence:
          "Designing a wearable, multi-modal interface prioritizes hands-free accessibility and real-world usability for people navigating dynamic, everyday environments outside a desktop screen.",
        href:
          "should-i-use-this.html#:~:text=Designing%20a%20wearable%2C%20multi-modal%20interface%20prioritizes%20hands-free%20accessibility%20and%20real-world%20usability%20for%20people%20navigating%20dynamic%2C%20everyday%20environments%20outside%20a%20desktop%20screen."
      }
    ]
  },
  {
    question:
      "How do people understand, trust, and collaborate with intelligent systems when errors carry real consequences?",
    answer:
      "Calibrated trust requires traceability. Users should never have to take an output on faith; systems earn trust when every claim, classification, or recommendation can be audited back to concrete evidence.",
    links: [
      {
        projectTitle: "Integrating Clinical Radiomics & Spatial Transcriptomics",
        sectionLabel: "02 / Auditability & Clinical Traceability",
        sentence:
          "Explicitly tracking cohort attrition (from 923 raw records to 157 density-classified patients) and documenting every feature encoding ensures that downstream clinical models remain transparent and verifiable by lab researchers.",
        href:
          "radiomics-spatial.html#:~:text=Explicitly%20tracking%20cohort%20attrition%20(from%20923%20raw%20records%20to%20157%20density-classified%20patients)%20and%20documenting%20every%20feature%20encoding%20ensures%20that%20downstream%20clinical%20models%20remain%20transparent%20and%20verifiable%20by%20lab%20researchers."
      },
      {
        projectTitle: "Justice Chamber",
        sectionLabel: "03 / Source Traceability & Calibrated Trust",
        sentence:
          "Linking every synthesized point directly to its underlying source document allows users to verify accuracy in real time and calibrate their trust in the system.",
        href:
          "justice-chamber.html#:~:text=Linking%20every%20synthesized%20point%20directly%20to%20its%20underlying%20source%20document%20allows%20users%20to%20verify%20accuracy%20in%20real%20time%20and%20calibrate%20their%20trust%20in%20the%20system."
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
        projectTitle: "E&M Creations",
        sectionLabel: "03 / Designing for Constrained Classrooms & Shared Habit-Building",
        sentence:
          "By combining stakeholder interviews, storyboard walkthroughs, and three physical prototype pivots, we translated real classroom constraints and educator quotes into a sanitation workflow that protects toddler safety while turning cleanup into a shared learning habit.",
        href:
          "em-creations.html#:~:text=By%20combining%20stakeholder%20interviews%2C%20storyboard%20walkthroughs%2C%20and%20three%20physical%20prototype%20pivots%2C%20we%20translated%20real%20classroom%20constraints%20and%20educator%20quotes%20into%20a%20sanitation%20workflow%20that%20protects%20toddler%20safety%20while%20turning%20cleanup%20into%20a%20shared%20learning%20habit."
      },
      {
        projectTitle: "Bridging the Digital & Cardiovascular Divide in Massachusetts",
        sectionLabel: "04 / Translating Spatial Insights Into The Pharmacy Bridge",
        sentence:
          "Because high-risk tracts are served by existing neighborhood pharmacies rather than empty pharmacy deserts, I designed The Pharmacy Bridge to place automation behind the pharmacy counter while keeping patient interaction human-centered and offline.",
        href:
          "geospatial-redlining.html#:~:text=Because%20high-risk%20tracts%20are%20served%20by%20existing%20neighborhood%20pharmacies%20rather%20than%20empty%20pharmacy%20deserts%2C%20I%20designed%20The%20Pharmacy%20Bridge%20to%20place%20automation%20behind%20the%20pharmacy%20counter%20while%20keeping%20patient%20interaction%20human-centered%20and%20offline."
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
        href:
          "geospatial-redlining.html#:~:text=Controlling%20for%20age%20and%20socioeconomic%20covariates%20increased%20model%20explanatory%20power%20more%20than%20eighty-fold"
      },
      {
        projectTitle: "Integrating Clinical Radiomics & Spatial Transcriptomics",
        sectionLabel: "01 / Defensive Data Hygiene & Cohort Stratification",
        sentence:
          "By cleaning 18 clinical and biomarker variables across 923 breast cancer patients and stratifying cohorts by breast density and menopausal status, this pipeline isolates structural patterns in tumor markers (ER, PR, HER2, TNBC) to support earlier, data-driven risk modeling via LASSO and SVM.",
        href:
          "radiomics-spatial.html#:~:text=By%20cleaning%2018%20clinical%20and%20biomarker%20variables%20across%20923%20breast%20cancer%20patients%20and%20stratifying%20cohorts%20by%20breast%20density%20and%20menopausal%20status%2C%20this%20pipeline%20isolates%20structural%20patterns%20in%20tumor%20markers%20(ER%2C%20PR%2C%20HER2%2C%20TNBC)%20to%20support%20earlier%2C%20data-driven%20risk%20modeling%20via%20LASSO%20and%20SVM."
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