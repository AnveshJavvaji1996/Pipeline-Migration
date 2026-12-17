const apiStatus = document.querySelector("#api-status");
const runButtons = [
  document.querySelector("#run-demo"),
  document.querySelector("#run-demo-secondary")
];
const stages = [...document.querySelectorAll(".stage-card")];
const orderTitle = document.querySelector("#deployment-title");
const orderCopy = document.querySelector("#deployment-copy");

async function checkHealth() {
  try {
    const response = await fetch("/health");
    const data = await response.json();

    if (!response.ok || data.status !== "UP") {
      throw new Error("API unavailable");
    }

    apiStatus.classList.add("online");
    apiStatus.querySelector("span:last-child").textContent = "Kitchen online";
  } catch {
    apiStatus.classList.add("offline");
    apiStatus.querySelector("span:last-child").textContent = "Kitchen offline";
  }
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

function setStage(stage, className, label) {
  stage.classList.remove("running", "complete");
  if (className) stage.classList.add(className);
  stage.querySelector(".stage-state").textContent = label;
}

async function runOrder() {
  runButtons.forEach((button) => { button.disabled = true; });
  document.querySelector("#workflow").scrollIntoView();
  orderTitle.textContent = "Order in progress";
  orderCopy.textContent = "The kitchen is working on your demo order.";
  stages.forEach((stage) => setStage(stage, "", "Waiting"));

  for (const stage of stages) {
    setStage(stage, "running", "In progress");
    await wait(520);
    setStage(stage, "complete", "Done");
  }

  orderTitle.textContent = "Order served";
  orderCopy.textContent = "All six steps are complete. Enjoy your meal!";
  runButtons.forEach((button) => { button.disabled = false; });
}

runButtons.forEach((button) => button.addEventListener("click", runOrder));
checkHealth();
