// js/app.js

// ------------------ Get references to inputs ------------------
const fullNameInput = document.getElementById("fullName");
const taglineInput = document.getElementById("tagline");
const aboutInput = document.getElementById("about");
const summaryInput = document.getElementById("summary");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const linkedinInput = document.getElementById("linkedin");
const githubInput = document.getElementById("github");
const educationInput = document.getElementById("education");
const skillsInput = document.getElementById("skills");
const projectsInput = document.getElementById("projects");
const experienceInput = document.getElementById("experience");
const targetRoleInput = document.getElementById("targetRole");
const achievementsInput = document.getElementById("achievements");
const photoInput = document.getElementById("photoInput");

// Optional extra fields
const certificateLinksInput = document.getElementById("certificateLinks");
const accentColorInput = document.getElementById("accentColor");
const resumeTemplateSelect = document.getElementById("resumeTemplate");

const generateBtn = document.getElementById("generateBtn");

// ------------------ Preview elements ------------------
const previewName = document.getElementById("previewName");
const previewTagline = document.getElementById("previewTagline");
const previewAbout = document.getElementById("previewAbout");
const previewSummary = document.getElementById("previewSummary");
const previewEducation = document.getElementById("previewEducation");
const previewSkills = document.getElementById("previewSkills");
const previewProjects = document.getElementById("previewProjects");
const previewExperience = document.getElementById("previewExperience");
const previewAchievements = document.getElementById("previewAchievements");
const previewEmail = document.getElementById("previewEmail");
const previewPhone = document.getElementById("previewPhone");
const previewLinkedin = document.getElementById("previewLinkedin");
const previewGithub = document.getElementById("previewGithub");
const previewPhoto = document.getElementById("previewPhoto");
const previewTemplateLabel = document.getElementById("previewTemplateLabel");

// ------------------ Theme elements ------------------
const portfolioCard = document.querySelector(".portfolio-card");
const theme1Btn = document.getElementById("theme1Btn");
const theme2Btn = document.getElementById("theme2Btn");

let currentTheme = "theme1";
let photoDataUrl = ""; // base64 image for profile photo

/* =======================================================
   PROFILE PHOTO HANDLING
   ======================================================= */
if (photoInput && previewPhoto) {
  photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      photoDataUrl = reader.result;
      previewPhoto.src = photoDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/* =======================================================
   TEXT CLEANING & SMALL AUTOCORRECT
   ======================================================= */

// Remove extra spaces
function normalizeSpaces(text) {
  return (text || "").replace(/\s+/g, " ").trim();
}

// Make name look proper: "swETHa s" -> "Swetha S"
function toTitleCaseName(name) {
  return normalizeSpaces(name)
    .split(" ")
    .filter(Boolean)
    .map(
      (part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
    )
    .join(" ");
}

// Common typos to auto-fix
const COMMON_TYPO_MAP = {
  devloper: "developer",
  devoloper: "developer",
  javscript: "JavaScript",
  javascritp: "JavaScript",
  reusme: "resume",
  resuem: "resume",
  portoflio: "portfolio",
};

// Fix common typos in text
function fixCommonTypos(text) {
  let result = text || "";
  for (const [wrong, correct] of Object.entries(COMMON_TYPO_MAP)) {
    const regex = new RegExp("\\b" + wrong + "\\b", "gi");
    result = result.replace(regex, correct);
  }
  return result;
}

// Clean a single-line text field
function cleanSentence(text) {
  let t = normalizeSpaces(fixCommonTypos(text));
  if (!t) return "";
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Clean multi-line fields (projects, experience, achievements)
function cleanMultiline(text) {
  if (!text) return "";
  return text
    .split("\n")
    .map((line) => normalizeSpaces(fixCommonTypos(line)))
    .join("\n");
}

/* =======================================================
   HELPER FUNCTIONS FOR LIST PREVIEW
   ======================================================= */

function updateListFromCommaSeparated(text, ulElement) {
  ulElement.innerHTML = "";
  const items = (text || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (items.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Add some items...";
    ulElement.appendChild(li);
    return;
  }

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

  if (items.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Add some items...";
    ulElement.appendChild(li);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ulElement.appendChild(li);
  });
}

/* =======================================================
   THEME SWITCHING
   ======================================================= */

function setTheme(theme) {
  if (!portfolioCard) return;
  portfolioCard.classList.remove("theme1", "theme2", "theme3");
  portfolioCard.classList.add(theme);
  currentTheme = theme;
}

if (theme1Btn) {
  theme1Btn.addEventListener("click", () => setTheme("theme1"));
}

if (theme2Btn) {
  theme2Btn.addEventListener("click", () => setTheme("theme2"));
}

// default theme
setTheme("theme1");

/* =======================================================
   RESUME TEMPLATE PREVIEW LABEL
   ======================================================= */

if (resumeTemplateSelect && previewTemplateLabel) {
  const templateNameMap = {
    "template-1": "Resume Template 1 (Classic)",
    "template-2": "Resume Template 2 (Sidebar)",
    "template-3": "Resume Template 3 (Minimal)",
  };

  // Set initial label
  previewTemplateLabel.textContent =
    templateNameMap[resumeTemplateSelect.value] ||
    "Using Resume Template 1 (Classic)";

  resumeTemplateSelect.addEventListener("change", () => {
    previewTemplateLabel.textContent =
      templateNameMap[resumeTemplateSelect.value] ||
      "Using Resume Template 1 (Classic)";
  });
}

/* =======================================================
   LIVE PREVIEW LISTENERS
   ======================================================= */

// Text fields
fullNameInput.addEventListener("input", () => {
  previewName.textContent = fullNameInput.value || "Your Name";
});

taglineInput.addEventListener("input", () => {
  previewTagline.textContent = taglineInput.value || "Your Tagline";
});

aboutInput.addEventListener("input", () => {
  previewAbout.textContent =
    aboutInput.value || "Write about yourself here...";
});

summaryInput.addEventListener("input", () => {
  previewSummary.textContent =
    summaryInput.value || "Your professional summary here...";
});

educationInput.addEventListener("input", () => {
  previewEducation.textContent =
    educationInput.value || "Your education details...";
});

emailInput.addEventListener("input", () => {
  previewEmail.textContent = emailInput.value || "you@example.com";
});

// Phone input: enforce 10 digits + nice preview
phoneInput.addEventListener("input", () => {
  // Keep only digits
  let digits = phoneInput.value.replace(/\D/g, "");

  // Limit to 10 digits
  digits = digits.slice(0, 10);
  phoneInput.value = digits;

  // Update preview nicely
  if (digits.length === 10) {
    previewPhone.textContent = `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  } else {
    previewPhone.textContent = "+91...";
  }
});

// Lists
skillsInput.addEventListener("input", () => {
  updateListFromCommaSeparated(skillsInput.value, previewSkills);
});

projectsInput.addEventListener("input", () => {
  updateListFromLines(projectsInput.value, previewProjects);
});

experienceInput.addEventListener("input", () => {
  updateListFromLines(experienceInput.value, previewExperience);
});

achievementsInput.addEventListener("input", () => {
  updateListFromLines(achievementsInput.value, previewAchievements);
});

// Links
linkedinInput.addEventListener("input", () => {
  const url = linkedinInput.value.trim();
  previewLinkedin.href = url || "#";
});

githubInput.addEventListener("input", () => {
  const url = githubInput.value.trim();
  previewGithub.href = url || "#";
});

// Accent color live preview
if (accentColorInput) {
  accentColorInput.addEventListener("input", () => {
    document.documentElement.style.setProperty(
      "--accent-color",
      accentColorInput.value
    );
  });
}

/* =======================================================
   GENERATE PORTFOLIO & SAVE DATA
   ======================================================= */

generateBtn.addEventListener("click", () => {
  // Basic validation
  if (!fullNameInput.value.trim()) {
    alert("Please enter your full name.");
    return;
  }

  if (!targetRoleInput.value.trim()) {
    alert("Please enter the target role (e.g., UI/UX Designer).");
    return;
  }

  if (!emailInput.value.trim()) {
    alert("Please enter your email.");
    return;
  }

  if (!projectsInput.value.trim()) {
    alert("Please enter at least one project.");
    return;
  }

  // Phone must be exactly 10 digits
  const phoneDigits = phoneInput.value.replace(/\D/g, "");
  if (phoneDigits.length !== 10) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  // Build cleaned data object (autocorrect + formatting)
  const data = {
    fullName: toTitleCaseName(fullNameInput.value),
    tagline: cleanSentence(taglineInput.value),
    about: cleanSentence(aboutInput.value),
    summary: cleanSentence(summaryInput.value),
    email: normalizeSpaces(emailInput.value),
    phone: phoneDigits,
    linkedin: normalizeSpaces(linkedinInput.value),
    github: normalizeSpaces(githubInput.value),
    education: cleanSentence(educationInput.value),
    skills: fixCommonTypos(skillsInput.value),
    projects: cleanMultiline(projectsInput.value),
    achievements: cleanMultiline(achievementsInput.value),
    experience: cleanMultiline(experienceInput.value),
    targetRole: cleanSentence(targetRoleInput.value),
    theme: currentTheme,
    photo: photoDataUrl,
    certificateLinks: certificateLinksInput
      ? cleanMultiline(certificateLinksInput.value)
      : "",
    accentColor: accentColorInput ? accentColorInput.value : "",
    resumeTemplate: resumeTemplateSelect
      ? resumeTemplateSelect.value
      : "template-1",
  };

  // Save to localStorage
  localStorage.setItem("portfolioData", JSON.stringify(data));

  // Open resume/portfolio page
  window.location.href = "portfolio.html";
});
