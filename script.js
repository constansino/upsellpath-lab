const presets = {
  phase2: {
    name: "Phase Two Offer",
    signal: "The first project is complete and the clearest next move is a second defined scope.",
    email:
      "Now that the first phase is complete, the easiest way to keep momentum is to turn the next logical step into a smaller defined phase instead of leaving it as a loose future idea.",
    dm:
      "We finished the first piece cleanly. If you want to keep momentum, I can map the next phase into one simple scope.",
    offer:
      "Suggested frame: phase two is not a brand-new project, it is the next logical conversion of what we already learned and built.",
    call:
      "The cleanest next step is phase two, not because bigger is always better, but because the current work already exposed where the next gain sits.",
  },
  retainer: {
    name: "Monthly Support Path",
    signal: "The delivered work created a reason for ongoing maintenance, optimization, or review.",
    email:
      "The project is done, but the work now needs consistency more than another one-off burst. That is usually the right point to move into a lighter monthly support structure.",
    dm:
      "This is the moment where a small monthly support plan usually works better than waiting for the next problem to pile up.",
    offer:
      "Suggested frame: ongoing support protects the value of the completed work instead of forcing a new scramble every time something shifts.",
    call:
      "What we just finished created an asset. The next smart move is maintaining and improving it before drift erodes the result.",
  },
  optimization: {
    name: "Optimization Sprint",
    signal: "The first result is live, and the next sale is a tighter improvement cycle based on real feedback.",
    email:
      "The initial delivery got the first version into the world. The natural next move is a short optimization sprint built around what the real response now shows us.",
    dm:
      "Now that the first version is live, the highest-leverage follow-up is usually a compact optimization sprint.",
    offer:
      "Suggested frame: this is not repeating the old work, it is sharpening it with live signal and lower guesswork.",
    call:
      "The first pass created signal. The next money is usually in optimizing the thing we can now see more clearly.",
  },
  advisory: {
    name: "Advisory Cadence",
    signal: "The client needs decision support, review, or strategic oversight after delivery.",
    email:
      "If you do not need another full project immediately, the cleaner next step may be a lighter advisory rhythm that keeps decisions sharp without turning into a larger engagement.",
    dm:
      "If the next move is more about staying aligned than building again right away, advisory may be the cleaner fit.",
    offer:
      "Suggested frame: the value is not constant output, it is reducing expensive uncertainty after the first engagement.",
    call:
      "You may not need another big build yet. You may just need a sharper decision cadence around what happens next.",
  },
  expansion: {
    name: "Scope Expansion",
    signal: "The initial work exposed adjacent revenue, channels, or assets that could justify a larger commercial follow-up.",
    email:
      "The first project solved one piece, but it also exposed a larger surface worth addressing. That creates a strong case for expanding scope while the context is still fresh.",
    dm:
      "The first work uncovered a bigger opportunity. If it helps, I can outline the cleanest expanded scope from here.",
    offer:
      "Suggested frame: the expansion is a continuation of visible opportunity, not a random add-on after delivery.",
    call:
      "The reason to expand now is simple: we can already see the next leverage point instead of guessing where it might be later.",
  },
};

const clientLabels = {
  founder: "founder",
  marketing: "marketing team",
  agency: "agency partner",
  operator: "operator",
};

const workLabels = {
  audit: "audit or strategy work",
  build: "project build",
  sprint: "one-off sprint",
  launch: "launch or campaign push",
};

const offerLabels = {
  phase2: "phase two",
  retainer: "monthly support",
  optimization: "optimization sprint",
  advisory: "advisory cadence",
};

const toneLines = {
  calm: "Keep the tone calm, strategic, and low-pressure.",
  warm: "Keep the tone warm and helpful without getting vague.",
  firm: "Keep the tone firm, commercial, and clear.",
  direct: "Keep the tone direct and growth-oriented.",
};

const pressureLines = {
  1: "Use very soft pressure.",
  2: "Use light pressure and keep the next step easy.",
  3: "Use balanced pressure with a clear paid next move.",
  4: "Use firm pressure and name the cost of waiting.",
  5: "Use direct pressure and a strong move-now-or-later frame.",
};

const emphasisMap = {
  momentum: "momentum after delivery",
  results: "recent results or wins",
  risk: "the cost of stopping now",
  speed: "faster next-step execution",
  continuity: "continuity with the completed work",
};

const presetSelect = document.getElementById("preset");
const presetGrid = document.getElementById("presetGrid");
const form = document.getElementById("upsellForm");
const pressureInput = document.getElementById("pressure");
const pressureValue = document.getElementById("pressureValue");
const sampleButton = document.getElementById("sampleButton");
const walletAddress = document.getElementById("walletAddress");
const copyWalletButton = document.getElementById("copyWalletButton");

const emailTitle = document.getElementById("emailTitle");
const dmTitle = document.getElementById("dmTitle");
const offerTitle = document.getElementById("offerTitle");
const emailText = document.getElementById("emailText");
const dmText = document.getElementById("dmText");
const offerText = document.getElementById("offerText");
const callText = document.getElementById("callText");
const ctaText = document.getElementById("ctaText");
const paymentText = document.getElementById("paymentText");

function selectedEmphasis() {
  return [...form.querySelectorAll('input[type="checkbox"]:checked')].map((input) => emphasisMap[input.value]);
}

function state() {
  return {
    presetKey: presetSelect.value,
    clientType: document.getElementById("clientType").value,
    workType: document.getElementById("workType").value,
    offerType: document.getElementById("offerType").value,
    tone: document.getElementById("tone").value,
    pressure: Number(pressureInput.value),
    emphasis: selectedEmphasis(),
    context: document.getElementById("context").value.trim(),
  };
}

function pressureLabel(level) {
  if (level <= 2) return "Soft";
  if (level === 3) return "Balanced";
  if (level === 4) return "Firm";
  return "Direct";
}

function renderPresetCards(activeKey) {
  presetGrid.innerHTML = "";

  Object.entries(presets).forEach(([key, preset]) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `preset-card${activeKey === key ? " is-active" : ""}`;
    card.innerHTML = `
      <p class="eyebrow">Preset</p>
      <h3>${preset.name}</h3>
      <strong>${preset.signal}</strong>
    `;

    card.addEventListener("click", () => {
      presetSelect.value = key;
      update();
    });

    presetGrid.appendChild(card);
  });
}

function emphasisLine(items) {
  if (!items.length) {
    return "Keep the message focused on the cleanest paid next step after the current work.";
  }

  return `Emphasize ${items.join(", ")}.`;
}

function contextLine(note) {
  if (!note) {
    return "Context: make the next offer feel like the natural continuation of delivered value, not a random new pitch.";
  }

  return `Context: ${note}.`;
}

function buildReply(base, data, mode) {
  const closeLine =
    mode === "offer"
      ? "Package the next move as a defined paid continuation, not an open-ended maybe."
      : "Close with one obvious paid next step instead of a vague availability check.";

  return [
    base,
    "",
    `Client: ${clientLabels[data.clientType]}. Completed work: ${workLabels[data.workType]}. Next offer: ${offerLabels[data.offerType]}.`,
    toneLines[data.tone],
    pressureLines[data.pressure],
    emphasisLine(data.emphasis),
    contextLine(data.context),
    closeLine,
  ].join("\n");
}

function buildOutput(data) {
  const preset = presets[data.presetKey];
  const email = buildReply(preset.email, data, "email");
  const dm = buildReply(preset.dm, data, "dm");
  const offer = buildReply(preset.offer, data, "offer");

  const call = [
    preset.call,
    `Offer path: ${offerLabels[data.offerType]}.`,
    `Tone: ${toneLines[data.tone]}`,
    `Pressure: ${pressureLabel(data.pressure)}.`,
    "End by naming the smallest paid next move instead of leaving the thread in appreciation mode.",
  ].join("\n");

  const cta = [
    `Suggested close CTA for this ${clientLabels[data.clientType]} client:`,
    "",
    `If you want to keep momentum from the ${workLabels[data.workType]}, I can outline the cleanest ${offerLabels[data.offerType]} option and send it over from here.`,
  ].join("\n");

  const payment = [
    "Preferred settlement: USDT or ETH to 0xB3e9568A9cbB624403743340358c85CCce130893",
    "",
    "Use this wallet for upsell script packs, retainer conversion support, or custom expansion offer rewrites.",
  ].join("\n");

  return { preset, email, dm, offer, call, cta, payment };
}

function update() {
  const data = state();
  const result = buildOutput(data);

  pressureValue.textContent = pressureLabel(data.pressure);
  emailTitle.textContent = `${result.preset.name} email`;
  dmTitle.textContent = `${result.preset.name} chat`;
  offerTitle.textContent = `${result.preset.name} frame`;
  emailText.textContent = result.email;
  dmText.textContent = result.dm;
  offerText.textContent = result.offer;
  callText.textContent = result.call;
  ctaText.textContent = result.cta;
  paymentText.textContent = result.payment;

  renderPresetCards(data.presetKey);
}

function fillPresetOptions() {
  Object.entries(presets).forEach(([key, preset]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = preset.name;
    presetSelect.appendChild(option);
  });
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function loadSample() {
  presetSelect.value = randomChoice(Object.keys(presets));
  document.getElementById("clientType").value = randomChoice(Object.keys(clientLabels));
  document.getElementById("workType").value = randomChoice(Object.keys(workLabels));
  document.getElementById("offerType").value = randomChoice(Object.keys(offerLabels));
  document.getElementById("tone").value = randomChoice(Object.keys(toneLines));
  pressureInput.value = String(1 + Math.floor(Math.random() * 5));
  document.getElementById("context").value = randomChoice([
    "The client liked the first project and there is still one visible bottleneck left on the table.",
    "Recent results created a case for a lighter monthly support structure.",
    "The first delivery went well, but stopping now likely leaves easy gains uncaptured.",
  ]);

  [...form.querySelectorAll('input[type="checkbox"]')].forEach((checkbox) => {
    checkbox.checked = Math.random() > 0.5;
  });

  update();
}

async function copyText(button, text) {
  const original = button.textContent;
  await navigator.clipboard.writeText(text);
  button.textContent = "Copied";
  setTimeout(() => {
    button.textContent = original;
  }, 1400);
}

fillPresetOptions();
presetSelect.value = "phase2";

form.addEventListener("input", update);
form.addEventListener("change", update);
sampleButton.addEventListener("click", loadSample);

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    copyText(button, target.textContent);
  });
});

copyWalletButton.addEventListener("click", () => copyText(copyWalletButton, walletAddress.textContent));

update();
