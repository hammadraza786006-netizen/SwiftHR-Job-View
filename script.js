// =============================================
// SwiftHR · Job Details (FE-10) — Vanilla JS
// =============================================


// ---------- Toast message ----------

var toastEl = document.getElementById("toast");
var toastTimer = null;

function showToast(message) {
  if (!toastEl) { return; }
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.hidden = true;
  }, 3000);
}


// ---------- SAVE button ----------

var saveBtn = document.getElementById("saveBtn");
var saved = false;

if (saveBtn) {
  saveBtn.addEventListener("click", function () {
    saved = !saved;
    saveBtn.textContent = saved ? "Saved ★" : "Save";
    saveBtn.classList.toggle("saved", saved);
    showToast(saved ? "Job saved" : "Removed from saved");
  });
}


// ---------- SHARE button (link copy) ----------

var shareBtn = document.getElementById("shareBtn");

if (shareBtn) {
  shareBtn.addEventListener("click", function () {
    var url = window.location.href;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast("Link copied to clipboard");
      });
    } else {
      showToast("Share this link: " + url);
    }
  });
}


// ---------- APPLY (modal form) ----------

var applyBtn = document.getElementById("applyBtn");
var applyModal = document.getElementById("applyModal");
var cancelBtn = document.getElementById("cancelBtn");
var doneBtn = document.getElementById("doneBtn");
var backdrop = document.getElementById("modalBackdrop");
var applyForm = document.getElementById("applyForm");
var successMsg = document.getElementById("successMsg");

function closeModal() {
  applyModal.hidden = true;
}

if (applyBtn) {
  applyBtn.addEventListener("click", function () {
    applyModal.hidden = false;
  });
}

if (cancelBtn) {
  cancelBtn.addEventListener("click", closeModal);
}

if (backdrop) {
  backdrop.addEventListener("click", closeModal);
}

if (applyForm) {
  // Ye sirf tab chalta hai jab required fields fill hon
  applyForm.addEventListener("submit", function (e) {
    e.preventDefault();
    applyForm.hidden = true;
    successMsg.hidden = false;
  });
}

if (doneBtn) {
  doneBtn.addEventListener("click", function () {
    closeModal();
    applyBtn.disabled = true;
    applyBtn.textContent = "Applied ✓";
    applyBtn.classList.add("applied");
    showToast("Application submitted");
  });
}


// ---------- ACCEPT / REJECT ----------

var acceptBtn = document.getElementById("acceptBtn");
var rejectBtn = document.getElementById("rejectBtn");
var statusBadge = document.getElementById("statusBadge");
var statusNote = document.getElementById("statusNote");

if (acceptBtn) {
  acceptBtn.addEventListener("click", function () {
    statusBadge.textContent = "Accepted";
    statusBadge.className = "badge badge-accepted";
    statusNote.textContent = "Status: Accepted — move to onboarding.";
    acceptBtn.disabled = true;
    rejectBtn.disabled = true;
    showToast("Application accepted ✅");
  });
}

if (rejectBtn) {
  rejectBtn.addEventListener("click", function () {
    statusBadge.textContent = "Rejected";
    statusBadge.className = "badge badge-rejected";
    statusNote.textContent = "Status: Rejected — candidate will be notified.";
    acceptBtn.disabled = true;
    rejectBtn.disabled = true;
    showToast("Application rejected ❌");
  });
}