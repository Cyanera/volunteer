const verified = sessionStorage.getItem("verified") === "true";
const activityIndex = sessionStorage.getItem("verifiedActivityIndex");

if (!verified || activityIndex === null || !ACTIVITIES[Number(activityIndex)]) {
  window.location.href = "index.html";
} else {
  const activity = ACTIVITIES[Number(activityIndex)];
  document.getElementById("activityName").textContent = activity.name;

  document.getElementById("goBtn").addEventListener("click", () => {
    window.open(activity.link, "_blank", "noopener,noreferrer");
  });

  document.getElementById("backBtn").addEventListener("click", () => {
    sessionStorage.removeItem("verified");
    sessionStorage.removeItem("verifiedActivityIndex");
    window.location.href = "index.html";
  });
}
