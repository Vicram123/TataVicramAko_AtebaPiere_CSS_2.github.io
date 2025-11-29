// Simple working time display
function updateTime() {
  const now = new Date();

  // For main footer - full date and time
  const currentTimeElement = document.getElementById("current-time");
  if (currentTimeElement) {
    currentTimeElement.textContent = now.toLocaleString();
  }

  // For fixed footer - time only
  const liveClockElement = document.getElementById("live-clock");
  if (liveClockElement) {
    liveClockElement.textContent = now.toLocaleTimeString();
  }
}

// Update immediately when page loads
document.addEventListener("DOMContentLoaded", function () {
  updateTime();
  // Update every second
  setInterval(updateTime, 1000);
});
