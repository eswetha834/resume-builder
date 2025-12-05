// ---------- Helpers for lists ----------
function updateListFromCommaSeparated(text, ulElement) {
  ulElement.innerHTML = "";
  const items = (text || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ulElement.appendChild(li);
  });
}

function updateListFromLines(text, ulElement) {
  ulElement.innerHTML = "";
  const items = (text || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ulElement.appendChild(li);
  });
}

// ---------- Bullet enhancement ----------
function enhanceBullet(line) {
  let t = (line || "").trim();
  if (!t) return "";
  t = t.charAt(0).toUpperCase() + t.slice(1);
  t = t.replace(/\.+$/, "");
  return t;
}

function updateEnhancedLines(text, ulElement) {
  ulElement.innerHTML = "";
  const items = (text || "")
    .split("\n")
    .map(enhanceBullet)
    .filter(Boolean);

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ulElement.appendChild(li);
  });
}

// ---------- Resume score ----------
function calculateScore(data) {
  let score = 0;

  if (data.summary?.length > 50) score += 15;
  if ((data.projects || "").split("\n").filter(Boolean).length >= 2)
    score += 25;
  if ((data.skills || "").split(",").filter(Boolean).length >= 5)
    score += 20;
  if (data.experience?.trim()) score += 15;
  if (data.achievements?.trim()) score += 10;
  if (data.photo) score += 5;
  if (data.linkedin) score += 5;
  if (data.github) score += 5;

  return Math.min(score, 100);
}

// ---------- ATS Suggestions ----------
function buildAtsSuggestions(data) {
  const suggestions = [];

  if (!data.summary || data.summary.length < 80)
    suggestions.push("Enhance your summary with more role-specific keywords.");

  if ((data.projects || "").split("\n").filter(Boolean).length < 2)
    suggestions.push("Add at least 2 strong relevant projects.");

  if ((data.skills || "").split(",").filter(Boolean).length < 5)
    suggestions.push("Add more skills (technical + tools).");

  if (!data.linkedin) suggestions.push("Add your LinkedIn profile.");

  if (!data.github) suggestions.push("Include GitHub if possible.");

  return suggestions;
}

// ---------- MAIN LOAD ----------
window.addEventListener("DOMContentLoaded", () => {
  const raw = localStorage.getItem("portfolioData");
  if (!raw) {
    alert("No portfolio data found! Redirecting...");
    return (window.location.href = "builder.html");
  }

  const data = JSON.parse(raw);

  // Basic Details
  document.getElementById("pName").textContent = data.fullName || "Your Name";
  document.getElementById("pTargetRole").textContent = data.targetRole || "";

  document.getElementById("pSummary").textContent =
    data.summary || "Summary not provided";

  document.getElementById("pEducation").textContent =
    data.education || "No education details";

  document.getElementById("pEmail").textContent = data.email || "NA";

  const digits = (data.phone || "").replace(/\D/g, "");
  const phoneDisplay =
    digits.length === 10
      ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
      : data.phone || "NA";

  document.getElementById("pPhone").textContent = phoneDisplay;

  document.getElementById("pLinkedin").href = data.linkedin || "#";
  document.getElementById("pGithub").href = data.github || "#";

  // Photo
  const pPhoto = document.getElementById("pPhoto");
  if (data.photo) pPhoto.src = data.photo;
  else pPhoto.style.display = "none";

  // Accent Color
  if (data.accentColor)
    document.documentElement.style.setProperty(
      "--accent-color",
      data.accentColor
    );

  // Template
  const page = document.querySelector(".resume-page");
  page.classList.add(data.resumeTemplate || "template-1");

  // Lists
  updateListFromCommaSeparated(data.skills, document.getElementById("pSkills"));
  updateEnhancedLines(data.projects, document.getElementById("pProjects"));
  updateEnhancedLines(data.experience, document.getElementById("pExperience"));
  updateListFromLines(data.achievements, document.getElementById("pAchievements"));
  updateListFromLines(
    data.certificateLinks,
    document.getElementById("pCertificates")
  );

  // Resume Score
  document.getElementById("resumeScoreValue").textContent =
    calculateScore(data);

  // ATS Suggestions
  const list = document.getElementById("atsSuggestionList");
  list.innerHTML = "";
  const suggestions = buildAtsSuggestions(data);
  suggestions.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    list.appendChild(li);
  });

  if (!suggestions.length) {
    const li = document.createElement("li");
    li.textContent = "Your resume is strong and ATS-friendly!";
    list.appendChild(li);
  }

  // ----------- Downloads ----------
  const pdfBtn = document.getElementById("downloadPdfBtn");
  pdfBtn?.addEventListener("click", () => {
    const opt = {
      margin: 0.5,
      filename: `${data.fullName.replace(/\s+/g, "_")}.pdf`,
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4" },
    };
    html2pdf().set(opt).from(page).save();
  });

  const wordBtn = document.getElementById("downloadDocxBtn");
  wordBtn?.addEventListener("click", () => {
    const blob = new Blob(
      [
        `<html><meta charset="UTF-8"><body>${page.innerHTML}</body></html>`,
      ],
      { type: "application/msword" }
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "resume.doc";
    a.click();
  });

  // Shared Link
  document.getElementById("copyLinkBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Resume link copied! Share with recruiters ✨");
  });

  // Drag & Drop Sections
  const container = document.getElementById("resumeSections");
  if (typeof Sortable !== "undefined")
    new Sortable(container, { animation: 150 });
});
