const checkboxes = Array.from(document.querySelectorAll(".check-item"));
const progressBadge = document.getElementById("progress-badge");
const resetBtn = document.getElementById("reset-btn");

function updateProgress() {
  const total = checkboxes.length;
  const checked = checkboxes.filter((box) => box.checked).length;
  const percent = total > 0 ? Math.round((checked / total) * 100) : 0;
  progressBadge.textContent = `${checked} / ${total} Completed (${percent}%)`;
}

checkboxes.forEach((box) => {
  box.addEventListener("change", updateProgress);
});

resetBtn.addEventListener("click", () => {
  checkboxes.forEach((box) => {
    box.checked = false;
  });
  updateProgress();
});

const scenarios = {
  redirect: {
    title: "Playbook: Redirect Loop (ERR_TOO_MANY_REDIRECTS)",
    cause:
      "Conflicting HTTP-to-HTTPS or www/non-www rules across web server config, .htaccess, application settings, or reverse proxy/CDN SSL mode.",
    checks: [
      "Trace response headers and redirect chains across HTTP and HTTPS requests.",
      "Check .htaccess rewrite rules and application base URL settings for opposing protocol or host redirects.",
      "Verify reverse-proxy/CDN encryption settings so the origin and edge do not bounce traffic back and forth.",
    ],
  },
  htaccess: {
    title: "Playbook: HTTP 500 / .htaccess & File Permissions",
    cause:
      "Invalid directive syntax in .htaccess, restrictive file/folder permissions, or an application/PHP error.",
    checks: [
      "Check server and PHP error logs for the exact timestamp and error detail.",
      "Test temporarily isolating .htaccess to see if a rewrite or directive caused the 500 error.",
      "Verify directories use 755 and files use 644 without overly permissive 777 settings.",
    ],
  },
  ssl: {
    title: "Playbook: SSL / Let's Encrypt Certificate or Renewal Failure",
    cause:
      "Expired certificate, domain/SAN mismatch, blocked ACME challenge path, or DNS pointing away from the issuing server.",
    checks: [
      "Inspect certificate validity dates, Subject Alternative Names (SAN), and issuer chain.",
      "Confirm the domain's A/AAAA records resolve to the server handling the challenge or renewal.",
      "Ensure /.well-known/acme-challenge/ is accessible and not blocked by redirects or auth rules.",
    ],
  },
};

const scenarioButtons = Array.from(document.querySelectorAll(".scenario-btn"));
const scenarioOutput = document.getElementById("scenario-output");

function renderScenario(key) {
  const item = scenarios[key];
  if (!item) return;
  const listItems = item.checks.map((step) => `<li>${step}</li>`).join("");
  scenarioOutput.innerHTML = `
    <h3>${item.title}</h3>
    <p><strong>Typical Root Cause:</strong> ${item.cause}</p>
    <p><strong>Triage Steps:</strong></p>
    <ul>${listItems}</ul>
  `;
}

scenarioButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    scenarioButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderScenario(btn.dataset.scenario);
  });
});

updateProgress();
renderScenario("redirect");
