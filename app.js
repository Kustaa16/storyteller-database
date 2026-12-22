const acts = [
  {
    title: "Waterdeep to the North",
    summary: "The party brings a valuable cargo north from Waterdeep. A winter procession, a quiet inn, and a doomed voyage set the campaign in motion—and pass an unfinished destiny to the PCs.",
    next: "Shape the transition from the shipwreck into the rescue at sea, and decide which details should remain mysteries for now.",
    encounters: [
      ["Winter's Procession", "A crowded celebration of winter puts devotion to Auril beside growing fear of the endless cold."],
      ["Cliffwatch Inn", "Sebastian Winters points the party toward their ship and a crew with a purpose of its own."],
      ["The Stormrider's Grace", "A strange song at departure hints that the heroes' fate is passing to the party."],
      ["Shadows on the Sea", "A disguised pirate ship, a supernatural storm, and a dragon turn the crossing into a wreck."],
      ["Open encounter slot", "Reserved for another possible scene, clue, or pivot in this act."]
    ]
  },
  {
    title: "Inn at the End of the World",
    summary: "After the wreck, the party reaches a remote inn caught between a coven, an old curse, and the road that may be their only escape.",
    next: "Clarify the rescue, the inn's protective shroud, and how the tarot cards guide—but do not solve—the escape.",
    encounters: [["Rescue at Sea", "The survivors are found by an unexpected vessel."], ["The Inn at the Edge", "A refuge with a dangerous secret offers the party shelter."], ["Night Attack", "An assault forces the party to choose whom to trust."], ["The Witch's Road", "A blindfolded passage offers a route out at a cost."], ["The Coven's Lair", "An alternate-world crawl conceals the source of the threat."]]
  },
  {
    title: "Bryn Shander & the Dragon",
    summary: "The survivors cross a frozen wilderness toward Bryn Shander, uncovering the Frostmaiden's hand and a dragon siege that will demand a hard choice.",
    next: "Connect the village clues, the march through the pass, and the dragon's vulnerabilities to the party's choices in Bryn Shander.",
    encounters: [["Frozen Village", "Ice zombies and a devastated settlement offer clues about the winter's reach."], ["The Pass", "A horde attack reveals the danger is greater than the coven."], ["A Night in the Blizzard", "A desperate camp tests the party's endurance."], ["Bryn Shander Under Siege", "Allies and civilians are caught in the dragon's attack."], ["The Crossroads Ballista", "The party can exploit the wounded dragon's recklessness."]]
  },
  {
    title: "Onward North",
    summary: "With the first form of the dragon defeated, the party gathers allies and travels north—where a weakened enemy and a hidden trap await.",
    next: "Decide which allies answer the call, and seed fair clues about the trap before the party reaches the Dreaded City.",
    encounters: [["Friends in Need", "A new threat forces the party to protect the people they have just met."], ["The Call to Arms", "The party chooses where to send word and which allies to gather."], ["Journey to the Dreaded City", "A dangerous trek raises the stakes before the next confrontation."], ["The Dreaded City", "Quiet streets and a weakened dragon offer an apparent opportunity."], ["The Walkway Trap", "The Frostmaiden's arrival turns the city's narrow paths into a battleground."]]
  },
  {
    title: "Dreaded City",
    summary: "The dragon's city is not as abandoned as it first appears. A goblin king, a demon alliance, and the dragon's second fall shape the act's climax.",
    next: "Plan the reveal of the demon forces and how the party can sever the connection keeping them in the world.",
    encounters: [["A City Under Watch", "Sparse patrols conceal the strength of the forces holding the city."], ["The Harper's Warning", "An ally's retreat reveals that the expected rescue has become a trap."], ["The Goblin King's Bargain", "The party learns who commands the army and what sustains it."], ["Demon Horde", "The enemy's true scale becomes impossible to ignore."], ["Fall of the Second Form", "The party confronts the dragon and changes the balance of the campaign."]]
  },
  {
    title: "To the Ice Barrier",
    summary: "A journey toward the barrier brings an uneasy dragon ally, ancient giant challenges, and the promise of a vessel capable of crossing the frozen frontier.",
    next: "Resolve the giants' change of heart and place clues to the vessel and the rime across the route north.",
    encounters: [["The Rider in the Ice", "The dragon recognizes the party and returns a weapon swallowed at sea."], ["The Giants' Challenges", "Combat, story, and riddle tests decide whether the giants will help."], ["The Frozen Spelljammer", "A stranded vessel holds the key to crossing the barrier."], ["The Rime", "The party must discover the words or means to pass through the ice."], ["The Frostmaiden's Palace", "A vision and a new threshold lead into the final act."]]
  },
  {
    title: "The Frostmaiden's Palace",
    summary: "The party enters Auril's stronghold for the final confrontation, the breaking of the curse, and a chance to end the winter's grip.",
    next: "Outline the palace's exploration, the final confrontation, and what freedom from the ring changes in the world.",
    encounters: [["The Palace Threshold", "The party enters a place shaped by the Frostmaiden's power."], ["Palace Exploration", "Find paths, revelations, and leverage within the frozen stronghold."], ["Fall from Grace", "The Frostmaiden's third form brings the final confrontation."], ["Broken Curse", "The party faces the consequences of freeing the ring-bearer."], ["After the Thaw", "Resolve the campaign's immediate aftermath and lasting choices."]]
  }
];

const statusOptions = ["Needs outline", "Draft", "Needs revision", "Ready"];
const tabs = document.querySelector("#act-tabs");
const panel = document.querySelector("#act-panel");
const storageKey = "frost-maiden-guide-status-v1";
const summaryStorageKey = "frost-maiden-guide-summaries-v1";
let selectedAct = 0;
let summaryStorageError = false;

function readStatuses() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

const statuses = readStatuses();

function readSummaries() {
  try {
    const saved = JSON.parse(localStorage.getItem(summaryStorageKey) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    summaryStorageError = true;
    return {};
  }
}

const summaries = readSummaries();

function drawTabs() {
  tabs.innerHTML = acts.map((act, index) => `
    <button class="act-tab" id="tab-${index}" type="button" role="tab" aria-controls="act-panel" aria-selected="${index === selectedAct}" tabindex="${index === selectedAct ? 0 : -1}" data-act="${index}">
      <span>ACT ${String(index + 1).padStart(2, "0")}</span>
    </button>`).join("");
  tabs.querySelectorAll(".act-tab").forEach((tab) => {
    tab.addEventListener("click", () => selectAct(Number(tab.dataset.act)));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? acts.length - 1 : (selectedAct + (event.key === "ArrowRight" ? 1 : -1) + acts.length) % acts.length;
      selectAct(next);
      tabs.querySelector(`[data-act="${next}"]`).focus();
    });
  });
}

function selectAct(index) {
  selectedAct = index;
  drawTabs();
  drawPanel();
}

function drawPanel() {
  const act = acts[selectedAct];
  panel.setAttribute("aria-labelledby", `tab-${selectedAct}`);
  panel.innerHTML = `
    <div class="act-content">
      <div class="act-heading">
        <div><p class="section-kicker">ACT ${String(selectedAct + 1).padStart(2, "0")} · ADVENTURE</p><h2>${act.title}</h2></div>
        <span class="act-index">${act.encounters.length} ENCOUNTER SLOTS</span>
      </div>
      <div class="act-summary-editor">
        <label for="act-summary">ADVENTURE SUMMARY</label>
        <textarea id="act-summary" rows="4" aria-describedby="summary-help summary-save-state"></textarea>
        <div class="summary-meta">
          <p id="summary-help">Edits autosave in this browser only; they aren't synced between devices.</p>
          <span id="summary-save-state" role="status"></span>
        </div>
      </div>
      <div class="encounter-grid">${act.encounters.map(([title, description], index) => {
        const key = `${selectedAct}-${index}`;
        const value = statuses[key] || "Needs outline";
        return `<article class="encounter-card"><div class="card-top"><span class="card-number">ENCOUNTER ${String(index + 1).padStart(2, "0")}</span><label><span class="visually-hidden">Status for ${title}</span><select class="status-select" data-key="${key}">${statusOptions.map((option) => `<option${option === value ? " selected" : ""}>${option}</option>`).join("")}</select></label></div><h3>${title}</h3><p>${description}</p></article>`;
      }).join("")}</div>
      <aside class="next-step"><strong>A THREAD TO PICK UP</strong><p>${act.next}</p></aside>
    </div>`;
  const summaryEditor = panel.querySelector("#act-summary");
  summaryEditor.value = summaries[selectedAct] ?? act.summary;
  const summarySaveState = panel.querySelector("#summary-save-state");
  summarySaveState.textContent = summaryStorageError
    ? "Saved summary data couldn't be read; new edits can still be saved."
    : "Autosaved in this browser";
  summaryEditor.addEventListener("input", () => {
    summaries[selectedAct] = summaryEditor.value;
    try {
      localStorage.setItem(summaryStorageKey, JSON.stringify(summaries));
      summarySaveState.textContent = "Saved in this browser";
      summaryStorageError = false;
    } catch {
      summarySaveState.textContent = "Couldn't save changes in this browser";
    }
  });
  panel.querySelectorAll(".status-select").forEach((select) => select.addEventListener("change", (event) => {
    statuses[event.target.dataset.key] = event.target.value;
    try { localStorage.setItem(storageKey, JSON.stringify(statuses)); } catch { /* The status still updates for this visit. */ }
    updateProgress();
  }));
}

function updateProgress() {
  const ready = acts[0].encounters.filter((_, index) => statuses[`0-${index}`] === "Ready").length;
  document.querySelector("#progress-label").textContent = `${ready} of ${acts[0].encounters.length} ready`;
  document.querySelector("#progress-bar").style.width = `${(ready / acts[0].encounters.length) * 100}%`;
}

drawTabs();
drawPanel();
updateProgress();
