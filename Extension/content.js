console.log("ToxiShield script injected");

const API_URL = "https://vishakhast-toxishield1.hf.space/api/predict";

function getRowContainer(element) {
  const host = window.location.hostname;

  if (host.includes("twitter.com") || host.includes("x.com")) {
    return element.closest("article[data-testid='tweet']") ||
           element.closest("article");
  }

  if (host.includes("instagram.com")) {
    return element.closest("li") ||
           element.closest("div[role='button']");
  }

  if (host.includes("youtube.com")) {
    return element.closest("ytd-comment-renderer") ||
           element.closest("#comment");
  }

  return null;
}

function isCommentText(el) {
  const host = window.location.hostname;

  if (host.includes("twitter.com") || host.includes("x.com")) {
    return !!el.closest("[data-testid='tweetText']");
  }

  if (host.includes("instagram.com")) {
    return !!el.closest("li");
  }

  if (host.includes("youtube.com")) {
    return !!el.closest("#content-text");
  }

  return false;
}

async function analyzeComment(text, element) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text })
    });

    const data = await response.json();
    if (!data || !data.label) return;

    
    fetch("http://127.0.0.1:5001/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text,
        label: data.label,
        platform: window.location.hostname
      })
    }).catch(err => console.log("Admin save failed:", err));

    if (data.label === "toxic") {
      applyToxicUI(element, data.toxicity_percent, data.toxicity_level);
    }

  } catch (error) {
    console.error("Error:", error);
  }
}

function applyToxicUI(element, percent, level) {
  if (element.dataset.toxishieldApplied) return;
  element.dataset.toxishieldApplied = "true";

  let isHidden = true;

  element.style.filter = "blur(6px)";
  element.style.transition = "0.2s ease";

  const container = getRowContainer(element);
  if (!container) return;

  const existingPosition = window.getComputedStyle(container).position;
  if (existingPosition === "static") {
    container.style.position = "relative";
  }

  if (container.dataset.toxishieldRow) return;
  container.dataset.toxishieldRow = "true";

  const btn = document.createElement("button");
  btn.innerText = "View";
  btn.style.position = "absolute";
  btn.style.top = "8px";
  btn.style.right = "8px";
  btn.style.padding = "4px 10px";
  btn.style.fontSize = "11px";
  btn.style.border = "none";
  btn.style.borderRadius = "8px";
  btn.style.cursor = "pointer";
  btn.style.background = "#ef4444";
  btn.style.color = "#fff";
  btn.style.zIndex = "9999";
  container.appendChild(btn);

  const info = document.createElement("div");
  info.innerText = `${percent}% • ${level}`;
  info.style.position = "absolute";
  info.style.top = "34px";
  info.style.right = "8px";
  info.style.fontSize = "10px";
  info.style.padding = "1px 5px";
  info.style.borderRadius = "4px";
  info.style.background = "rgba(0,0,0,0.6)";
  info.style.color = "#fff";
  info.style.zIndex = "9999";
  info.style.whiteSpace = "nowrap";
  container.appendChild(info);

  const tooltip = document.createElement("div");
  tooltip.innerText = "⚠ Toxic comment detected";
  tooltip.style.position = "absolute";
  tooltip.style.top = "60px";
  tooltip.style.right = "8px";
  tooltip.style.background = "rgba(0,0,0,0.85)";
  tooltip.style.color = "#fff";
  tooltip.style.fontSize = "11px";
  tooltip.style.padding = "4px 8px";
  tooltip.style.borderRadius = "6px";
  tooltip.style.whiteSpace = "nowrap";
  tooltip.style.opacity = "0";
  tooltip.style.pointerEvents = "none";
  tooltip.style.transition = "0.2s";
  tooltip.style.zIndex = "9999";
  container.appendChild(tooltip);

  element.addEventListener("mouseenter", () => { tooltip.style.opacity = "1"; });
  element.addEventListener("mouseleave", () => { tooltip.style.opacity = "0"; });

  btn.onclick = () => {
    isHidden = !isHidden;
    container.querySelectorAll("[data-toxishield-applied]").forEach(el => {
      el.style.filter = isHidden ? "blur(6px)" : "none";
    });
    btn.innerText = isHidden ? "View" : "Hide";
    btn.style.background = isHidden ? "#ef4444" : "#3b82f6";
  };
}

function scanComments() {
  const spans = document.querySelectorAll("span");
  spans.forEach(el => {
    if (!isCommentText(el)) return; 

    const text = el.innerText?.trim();
    if (
      text &&
      text.length > 5 &&
      !el.dataset.toxishieldChecked
    ) {
      el.dataset.toxishieldChecked = "true";
      analyzeComment(text, el);
    }
  });
}

setInterval(scanComments, 1500);