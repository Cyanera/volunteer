const select = document.getElementById("activitySelect");
const idInput = document.getElementById("studentId");
const checkBtn = document.getElementById("checkBtn");
const errorMsg = document.getElementById("errorMsg");

ACTIVITIES.forEach((activity, index) => {
  const opt = document.createElement("option");
  opt.value = index;
  opt.textContent = activity.name;
  select.appendChild(opt);
});

function showError(text) {
  errorMsg.textContent = text;
  errorMsg.classList.add("show");
}

function hideError() {
  errorMsg.classList.remove("show");
  errorMsg.textContent = "";
}

checkBtn.addEventListener("click", () => {
  hideError();

  const studentId = idInput.value.trim();
  const activityIndex = select.value;

  if (!studentId) {
    showError("يرجى إدخال الرقم الجامعي.");
    return;
  }

  if (activityIndex === "") {
    showError("يرجى اختيار النشاط التطوعي.");
    return;
  }

  const activity = ACTIVITIES[Number(activityIndex)];
  const isEligible = activity.ids.includes(studentId);

  if (isEligible) {
    sessionStorage.setItem("verifiedActivityIndex", activityIndex);
    sessionStorage.setItem("verified", "true");
    window.location.href = "result.html";
  } else {
    showError("عذرًا، الرقم الجامعي غير مسجل ضمن المشاركات في هذا النشاط. يرجى التأكد من الرقم الجامعي واسم النشاط.");
  }
});

idInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkBtn.click();
  }
});
