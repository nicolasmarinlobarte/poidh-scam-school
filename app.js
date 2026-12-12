/*
  Scam School — game logic.
  No network requests, no storage, no analytics. The score lives in this tab only.
*/
(function () {
  "use strict";

  var cases = window.SCAM_SCHOOL_CASES;
  var total = cases && cases.length ? cases.length : 0;
  var current = 0;
  var correct = 0;
  var answered = false;
  var reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  function byId(id) {
    return document.getElementById(id);
  }

  var el = {
    intro: byId("screen-intro"),
    game: byId("screen-game"),
    final: byId("screen-final"),
    start: byId("start-btn"),
    caseCounter: byId("case-counter"),
    score: byId("score"),
    progressTrack: byId("progress-track"),
    progressFill: byId("progress-fill"),
    caseTab: byId("case-tab"),
    caseHeading: byId("case-heading"),
    caseHeadingPrefix: byId("case-heading-prefix"),
    caseContext: byId("case-context"),
    evidence: byId("evidence"),
    channelTag: byId("channel-tag"),
    meta: byId("msg-meta"),
    messageBody: byId("message-body"),
    verdictSlot: byId("verdict-slot"),
    verdictValue: byId("verdict-value"),
    verdictActions: byId("verdict-actions"),
    answerScam: byId("answer-scam"),
    answerSafe: byId("answer-safe"),
    feedback: byId("feedback"),
    resultPill: byId("result-pill"),
    caseCategory: byId("case-category"),
    feedbackTitle: byId("feedback-title"),
    feedbackSummary: byId("feedback-summary"),
    decisiveLabel: byId("decisive-label"),
    decisiveText: byId("decisive-text"),
    flagsHeading: byId("flags-heading"),
    flagsList: byId("flags-list"),
    actionHeading: byId("action-heading"),
    actionText: byId("action-text"),
    next: byId("next-btn"),
    finalTitle: byId("final-title"),
    finalLede: byId("final-lede"),
    finalCorrect: byId("final-correct"),
    finalRank: byId("final-rank"),
    rankBlurb: byId("rank-blurb"),
    shareBtn: byId("share-btn"),
    copyBtn: byId("copy-btn"),
    sharePreview: byId("share-preview"),
    shareStatus: byId("share-status"),
    again: byId("again-btn")
  };

  if (!total) {
    if (el.start) {
      el.start.disabled = true;
      el.start.textContent = "Case file unavailable";
    }
    return;
  }

  function twoDigits(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function setScreen(name) {
    el.intro.hidden = name !== "intro";
    el.game.hidden = name !== "game";
    el.final.hidden = name !== "final";
  }

  function scrollToTop() {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } catch (err) {
      window.scrollTo(0, 0);
    }
  }

  function focusQuietly(node) {
    if (!node) {
      return;
    }
    try {
      node.focus({ preventScroll: true });
    } catch (err) {
      node.focus();
    }
  }

  function updateProgress() {
    var completed = current + (answered ? 1 : 0);
    var pct = total ? (completed / total) * 100 : 0;
    el.progressFill.style.width = pct + "%";
    el.progressTrack.setAttribute("aria-valuenow", String(completed));
    el.progressTrack.setAttribute("aria-valuetext", completed + " of " + total + " cases completed");
  }

  function renderMeta(rows) {
    el.meta.innerHTML = "";
    rows.forEach(function (row) {
      var wrap = document.createElement("div");
      wrap.className = "meta-row" + (row.label === "Subject" ? " meta-row--subject" : "");
      var term = document.createElement("dt");
      term.textContent = row.label;
      var value = document.createElement("dd");
      value.textContent = row.value;
      wrap.appendChild(term);
      wrap.appendChild(value);
      el.meta.appendChild(wrap);
    });
  }

  function resetVerdict() {
    el.verdictSlot.classList.remove("is-revealed");
    el.verdictValue.className = "verdict-pending";
    el.verdictValue.textContent = "Pending";
  }

  function stampVerdict(isScam) {
    var stamp = document.createElement("span");
    stamp.className = "verdict-stamp " + (isScam ? "verdict-stamp--scam" : "verdict-stamp--safe");
    stamp.textContent = isScam ? "Scam" : "Safe";
    el.verdictValue.className = "";
    el.verdictValue.textContent = "";
    el.verdictValue.appendChild(stamp);
    el.verdictSlot.classList.add("is-revealed");
  }

  function renderCase() {
    var c = cases[current];
    answered = false;

    el.caseCounter.textContent = "Case " + (current + 1) + " of " + total;
    el.caseTab.textContent = "Case " + twoDigits(current + 1);
    el.caseHeadingPrefix.textContent = "Case " + (current + 1) + " of " + total + ". ";
    el.caseContext.textContent = c.context;
    el.channelTag.textContent = c.channel;
    el.evidence.className = "evidence evidence--" + c.kind;
    renderMeta(c.meta);
    el.messageBody.innerHTML = c.body;

    resetVerdict();
    el.verdictActions.hidden = false;
    el.feedback.hidden = true;
    el.feedback.classList.remove("is-correct", "is-wrong", "is-scam", "is-safe");
    el.resultPill.className = "result-pill";
    el.score.textContent = String(correct);
    updateProgress();

    scrollToTop();
    window.setTimeout(function () {
      focusQuietly(el.caseHeading);
    }, 30);
  }

  function rankFor(score) {
    if (score === total) {
      return {
        name: "Chief Inspector",
        note: "A clean file. You spotted every red flag, including the one message that was real."
      };
    }
    if (score >= 8) {
      return {
        name: "Senior Sleuth",
        note: "Sharp eyes. You check before you act, and it shows."
      };
    }
    if (score >= 6) {
      return {
        name: "Field Detective",
        note: "A solid read on the file. Review the subtle cases and the checklist; you’ll be sharper next time."
      };
    }
    if (score >= 4) {
      return {
        name: "Junior Investigator",
        note: "You caught several tells. The checklist below is the next thing to practice."
      };
    }
    return {
      name: "Rookie Recruit",
      note: "Scams are built to fool careful people. Read the checklist below, then open the file again — the patterns will start to stand out."
    };
  }

  function fillList(items) {
    el.flagsList.innerHTML = "";
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      el.flagsList.appendChild(li);
    });
  }

  function showFeedback(c, isCorrect) {
    el.resultPill.textContent = isCorrect ? "✓ Correct" : "✕ Not quite";
    el.resultPill.className = "result-pill " + (isCorrect ? "is-correct" : "is-wrong");
    el.caseCategory.textContent = c.category;
    el.feedbackTitle.textContent =
      (isCorrect ? "Correct — " : "Not quite — ") +
      "this one is " +
      (c.isScam ? "a scam." : "legitimate.");

    el.feedbackSummary.textContent = c.summary;
    el.decisiveLabel.textContent = c.isScam ? "Decisive red flag" : "Why it’s safe";
    el.decisiveText.textContent = c.decisive;
    el.flagsHeading.textContent = c.isScam ? "Red flags" : "Why it holds up";
    fillList(c.flags);
    el.actionHeading.textContent = c.isScam ? "What to do" : "The safe habit";
    el.actionText.textContent = c.action;

    el.next.innerHTML =
      (current === total - 1 ? "See my field report" : "Next case") +
      ' <span aria-hidden="true">→</span>';

    el.feedback.hidden = false;
    el.feedback.classList.add(isCorrect ? "is-correct" : "is-wrong");
    el.feedback.classList.add(c.isScam ? "is-scam" : "is-safe");
    el.verdictActions.hidden = true;
    el.evidence.classList.add("is-revealed");
    stampVerdict(c.isScam);
    el.score.textContent = String(correct);
    updateProgress();

    window.setTimeout(function () {
      focusQuietly(el.feedbackTitle);
      if (el.verdictSlot.scrollIntoView) {
        try {
          el.verdictSlot.scrollIntoView({
            behavior: reduceMotion.matches ? "auto" : "smooth",
            block: "start"
          });
        } catch (err) {
          el.verdictSlot.scrollIntoView(true);
        }
      }
    }, 40);
  }

  function answer(choice) {
    if (answered) {
      return;
    }
    var c = cases[current];
    var choseScam = choice === "scam";
    var isCorrect = choseScam === c.isScam;
    answered = true;
    if (isCorrect) {
      correct += 1;
    }
    showFeedback(c, isCorrect);
  }

  function beginGame() {
    current = 0;
    correct = 0;
    answered = false;
    el.score.textContent = "0";
    setScreen("game");
    renderCase();
  }

  function goToNext() {
    if (!answered) {
      return;
    }
    if (current === total - 1) {
      showFinal();
      return;
    }
    current += 1;
    renderCase();
  }

  function buildShareText() {
    return "Score: " + correct + "/" + total + " · Rank: " + rankFor(correct).name + ".";
  }

  function setShareStatus(message) {
    if (el.shareStatus) {
      el.shareStatus.textContent = message;
    }
  }

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.className = "clipboard-helper";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  function copyScoreText(text, successMessage) {
    function success() {
      setShareStatus(successMessage || "Score and rank copied.");
    }
    function fallback() {
      if (fallbackCopy(text)) {
        success();
      } else {
        setShareStatus("Copy didn’t work. Select the score text above and copy it.");
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        navigator.clipboard.writeText(text).then(success).catch(fallback);
      } catch (err) {
        fallback();
      }
    } else {
      fallback();
    }
  }

  function shareScore() {
    var text = buildShareText();
    if (!navigator.share) {
      copyScoreText(text, "Score and rank copied. Paste it wherever you like.");
      return;
    }
    var payload = {
      title: "Scam School",
      text: text
    };
    if ((window.location.protocol === "http:" || window.location.protocol === "https:") && window.location.origin) {
      payload.url = window.location.origin + window.location.pathname;
    }
    try {
      navigator.share(payload).then(function () {
        setShareStatus("Score shared.");
      }).catch(function (err) {
        if (err && err.name === "AbortError") {
          setShareStatus("Share cancelled.");
          return;
        }
        copyScoreText(text, "Sharing isn’t available here, so your score text was copied.");
      });
    } catch (err) {
      copyScoreText(text, "Sharing isn’t available here, so your score text was copied.");
    }
  }

  function showFinal() {
    var rank = rankFor(correct);
    setScreen("final");
    el.finalCorrect.textContent = String(correct);
    el.finalLede.textContent =
      "You made " + correct + " correct " + (correct === 1 ? "call" : "calls") +
      " out of " + total + ".";
    el.finalRank.textContent = rank.name;
    el.rankBlurb.textContent = rank.note;
    el.sharePreview.textContent = "“" + buildShareText() + "”";
    setShareStatus("");
    scrollToTop();
    window.setTimeout(function () {
      focusQuietly(el.finalTitle);
    }, 30);
  }

  el.start.addEventListener("click", beginGame);
  el.answerScam.addEventListener("click", function () {
    answer("scam");
  });
  el.answerSafe.addEventListener("click", function () {
    answer("safe");
  });
  el.next.addEventListener("click", goToNext);
  el.shareBtn.addEventListener("click", shareScore);
  el.copyBtn.addEventListener("click", function () {
    copyScoreText(buildShareText(), "Score and rank copied.");
  });
  el.again.addEventListener("click", beginGame);

  el.progressTrack.setAttribute("aria-valuemax", String(total));
})();
