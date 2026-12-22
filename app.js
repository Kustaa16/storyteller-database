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
const assetTypes = ["Note", "Map", "NPC", "Treasure", "Monster", "Equipment", "Spell", "Miniature", "Audio", "Video", "Other"];
const defaultCampaign = "Trial of the Frost Maiden";
const tabs = document.querySelector("#act-tabs");
const panel = document.querySelector("#act-panel");
const storageKey = "frost-maiden-guide-status-v1";
const summaryStorageKey = "frost-maiden-guide-summaries-v1";
const assetStorageKey = "frost-maiden-guide-assets-v1";
let selectedAct = 0;
let selectedTab = 0;
let summaryStorageError = false;
let assetStorageError = false;
let editingAssetId = null;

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

function readAssets() {
  try {
    const saved = JSON.parse(localStorage.getItem(assetStorageKey) || "[]");
    if (Array.isArray(saved)) return saved.filter((asset) => asset && typeof asset === "object");
    assetStorageError = true;
    return [];
  } catch {
    assetStorageError = true;
    return [];
  }
}

const assetRecords = readAssets();

function drawTabs() {
  tabs.innerHTML = `${acts.map((act, index) => `
    <button class="act-tab" id="tab-${index}" type="button" role="tab" aria-controls="act-panel" aria-selected="${index === selectedTab}" tabindex="${index === selectedTab ? 0 : -1}" data-tab-index="${index}">
      <span>ACT ${String(index + 1).padStart(2, "0")}</span>
    </button>`).join("")}
    <button class="act-tab assets-tab" id="tab-assets" type="button" role="tab" aria-controls="act-panel" aria-selected="${selectedTab === acts.length}" tabindex="${selectedTab === acts.length ? 0 : -1}" data-tab-index="${acts.length}">ASSETS</button>`;
  tabs.querySelectorAll(".act-tab").forEach((tab) => {
    tab.addEventListener("click", () => selectTab(Number(tab.dataset.tabIndex)));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const tabCount = acts.length + 1;
      const next = event.key === "Home" ? 0 : event.key === "End" ? tabCount - 1 : (selectedTab + (event.key === "ArrowRight" ? 1 : -1) + tabCount) % tabCount;
      selectTab(next);
      tabs.querySelector(`[data-tab-index="${next}"]`).focus();
    });
  });
}

function selectTab(index) {
  selectedTab = index;
  drawTabs();
  if (index === acts.length) {
    drawAssetLibrary();
    return;
  }
  selectedAct = index;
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

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function persistAssets() {
  try {
    localStorage.setItem(assetStorageKey, JSON.stringify(assetRecords));
    assetStorageError = false;
    return true;
  } catch {
    return false;
  }
}

function drawAssetLibrary() {
  panel.setAttribute("aria-labelledby", "tab-assets");
  panel.innerHTML = `
    <div class="act-content assets-content">
      <div class="act-heading">
        <div><p class="section-kicker">CAMPAIGN LIBRARY</p><h2>Assets</h2><p>Keep story material in one place, then filter it by campaign, type, or encounter.</p></div>
        <span class="act-index">${assetRecords.length} ${assetRecords.length === 1 ? "ASSET" : "ASSETS"}</span>
      </div>
      <form class="asset-form" id="asset-form">
        <div class="asset-form-heading"><div><p class="section-kicker">ADD TO THE LIBRARY</p><h3 id="asset-form-title">New asset</h3></div><button class="text-button" id="cancel-asset-edit" type="button" hidden>Cancel edit</button></div>
        <div class="asset-fields">
          <label for="asset-name">Name<input id="asset-name" name="name" required maxlength="120" placeholder="e.g. Stormrider's Grace"></label>
          <label for="asset-type">Type<select id="asset-type" name="type" required><option value="">Choose a type</option>${assetTypes.map((type) => `<option>${type}</option>`).join("")}</select></label>
          <label for="asset-campaign">Campaign<input id="asset-campaign" name="campaign" required maxlength="120" value="${defaultCampaign}" list="campaign-options"><datalist id="campaign-options"><option value="${defaultCampaign}"></datalist></label>
          <label for="asset-encounter">Encounter<input id="asset-encounter" name="encounter" maxlength="160" placeholder="Campaign-wide or an encounter" list="encounter-options"><datalist id="encounter-options">${acts.flatMap((act, actIndex) => act.encounters.map(([title]) => `<option value="Act ${actIndex + 1} · ${escapeHtml(title)}">`)).join("")}</datalist></label>
          <label class="asset-field-wide" for="asset-text">Description / notes<textarea id="asset-text" name="text" rows="4" placeholder="Add the details you want to keep with this asset."></textarea></label>
          <label for="asset-audio">Audio link<input id="asset-audio" name="audioUrl" type="url" placeholder="https://..."></label>
          <label for="asset-video">Video link<input id="asset-video" name="videoUrl" type="url" placeholder="https://..."></label>
          <label class="asset-field-wide" for="asset-image">Image URL<input id="asset-image" name="imageUrl" type="url" placeholder="https://..."></label>
        </div>
        <div class="asset-form-footer"><button class="primary-button" id="save-asset" type="submit">Save asset</button><span id="asset-form-message" role="status">${assetStorageError ? "Previously saved assets couldn't be read. New entries can still be added." : "Assets are saved in this browser only."}</span></div>
      </form>

      <section class="asset-library" aria-labelledby="asset-library-title">
        <div class="asset-library-heading"><div><p class="section-kicker">BROWSE</p><h3 id="asset-library-title">All assets</h3></div><span id="asset-count" class="asset-count"></span></div>
        <div class="asset-filters">
          <label class="asset-search" for="asset-search">Search<input id="asset-search" type="search" placeholder="Name, notes, or link details"></label>
          <label for="filter-type">Type<select id="filter-type"><option value="">All types</option>${assetTypes.map((type) => `<option>${type}</option>`).join("")}</select></label>
          <label for="filter-campaign">Campaign<select id="filter-campaign"><option value="">All campaigns</option></select></label>
          <label for="filter-encounter">Encounter<select id="filter-encounter"><option value="">All encounters</option></select></label>
        </div>
        <div id="asset-list" class="asset-list" aria-live="polite"></div>
      </section>
    </div>`;

  const form = panel.querySelector("#asset-form");
  const assetList = panel.querySelector("#asset-list");
  const formMessage = panel.querySelector("#asset-form-message");
  const cancelEdit = panel.querySelector("#cancel-asset-edit");
  const typeFilter = panel.querySelector("#filter-type");
  const campaignFilter = panel.querySelector("#filter-campaign");
  const encounterFilter = panel.querySelector("#filter-encounter");
  const search = panel.querySelector("#asset-search");

  function renderAssetList() {
    panel.querySelector(".act-index").textContent = `${assetRecords.length} ${assetRecords.length === 1 ? "ASSET" : "ASSETS"}`;
    const currentCampaign = campaignFilter.value;
    const campaigns = [...new Set([defaultCampaign, ...assetRecords.map((asset) => asset.campaign).filter(Boolean)])].sort();
    campaignFilter.innerHTML = `<option value="">All campaigns</option>${campaigns.map((campaign) => `<option value="${escapeHtml(campaign)}">${escapeHtml(campaign)}</option>`).join("")}`;
    campaignFilter.value = campaigns.includes(currentCampaign) ? currentCampaign : "";

    const currentEncounter = encounterFilter.value;
    const encounters = [...new Set(assetRecords.map((asset) => asset.encounter).filter(Boolean))].sort();
    encounterFilter.innerHTML = `<option value="">All encounters</option>${encounters.map((encounter) => `<option value="${escapeHtml(encounter)}">${escapeHtml(encounter)}</option>`).join("")}`;
    encounterFilter.value = encounters.includes(currentEncounter) ? currentEncounter : "";

    const query = search.value.trim().toLowerCase();
    const matchingAssets = assetRecords.filter((asset) => {
      const searchable = [asset.name, asset.campaign, asset.encounter, asset.text, asset.audioUrl, asset.videoUrl, asset.imageUrl].join(" ").toLowerCase();
      return (!typeFilter.value || asset.type === typeFilter.value)
        && (!campaignFilter.value || asset.campaign === campaignFilter.value)
        && (!encounterFilter.value || asset.encounter === encounterFilter.value)
        && (!query || searchable.includes(query));
    });
    panel.querySelector("#asset-count").textContent = `${matchingAssets.length} of ${assetRecords.length} shown`;

    if (matchingAssets.length === 0) {
      assetList.innerHTML = `<p class="asset-empty">${assetRecords.length ? "No assets match these filters." : "No assets yet. Add one above to start building your campaign library."}</p>`;
      return;
    }

    assetList.innerHTML = matchingAssets.map((asset) => {
      const imageUrl = safeHttpUrl(asset.imageUrl);
      const audioUrl = safeHttpUrl(asset.audioUrl);
      const videoUrl = safeHttpUrl(asset.videoUrl);
      const mediaLinks = [
        audioUrl && `<a href="${escapeHtml(audioUrl)}" target="_blank" rel="noopener noreferrer">Listen</a>`,
        videoUrl && `<a href="${escapeHtml(videoUrl)}" target="_blank" rel="noopener noreferrer">Watch</a>`
      ].filter(Boolean).join("");
      return `<article class="asset-card">
        <div class="asset-card-top"><span class="asset-type">${escapeHtml(asset.type)}</span><div class="asset-actions"><button type="button" data-edit-asset="${escapeHtml(asset.id)}">Edit</button><button type="button" data-delete-asset="${escapeHtml(asset.id)}">Delete</button></div></div>
        <h4>${escapeHtml(asset.name)}</h4>
        <p class="asset-location">${escapeHtml(asset.campaign)}${asset.encounter ? ` <span>·</span> ${escapeHtml(asset.encounter)}` : " <span>·</span> Campaign-wide"}</p>
        ${asset.text ? `<p class="asset-description">${escapeHtml(asset.text).replace(/\n/g, "<br>")}</p>` : ""}
        ${imageUrl ? `<a class="asset-image-link" href="${escapeHtml(imageUrl)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(asset.name)}" loading="lazy"></a>` : ""}
        ${mediaLinks ? `<div class="asset-media-links">${mediaLinks}</div>` : ""}
      </article>`;
    }).join("");
  }

  function resetAssetForm(message) {
    form.reset();
    form.querySelector("#asset-campaign").value = defaultCampaign;
    form.querySelector("#asset-type").value = "";
    editingAssetId = null;
    panel.querySelector("#asset-form-title").textContent = "New asset";
    panel.querySelector("#save-asset").textContent = "Save asset";
    cancelEdit.hidden = true;
    if (message) formMessage.textContent = message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const linkValues = {};
    for (const id of ["asset-audio", "asset-video", "asset-image"]) {
      const input = form.querySelector(`#${id}`);
      input.setCustomValidity("");
      const value = input.value.trim();
      const safeUrl = value ? safeHttpUrl(value) : "";
      if (value && !safeUrl) {
        input.setCustomValidity("Enter a valid http or https link.");
        input.reportValidity();
        return;
      }
      linkValues[id] = safeUrl;
    }

    const asset = {
      id: editingAssetId || `asset-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
      name: form.querySelector("#asset-name").value.trim(),
      type: form.querySelector("#asset-type").value,
      campaign: form.querySelector("#asset-campaign").value.trim(),
      encounter: form.querySelector("#asset-encounter").value.trim(),
      text: form.querySelector("#asset-text").value.trim(),
      audioUrl: linkValues["asset-audio"],
      videoUrl: linkValues["asset-video"],
      imageUrl: linkValues["asset-image"]
    };
    const existingIndex = assetRecords.findIndex((record) => record.id === editingAssetId);
    if (existingIndex >= 0) assetRecords[existingIndex] = asset;
    else assetRecords.push(asset);

    const saved = persistAssets();
    resetAssetForm(saved ? "Asset saved in this browser." : "Couldn't save the asset in this browser; it will be lost when this page closes.");
    renderAssetList();
  });

  cancelEdit.addEventListener("click", () => resetAssetForm("Edit cancelled."));
  assetList.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit-asset]");
    const deleteButton = event.target.closest("[data-delete-asset]");
    if (editButton) {
      const asset = assetRecords.find((record) => record.id === editButton.dataset.editAsset);
      if (!asset) return;
      editingAssetId = asset.id;
      for (const [field, value] of Object.entries({
        "asset-name": asset.name,
        "asset-type": asset.type,
        "asset-campaign": asset.campaign,
        "asset-encounter": asset.encounter,
        "asset-text": asset.text,
        "asset-audio": asset.audioUrl,
        "asset-video": asset.videoUrl,
        "asset-image": asset.imageUrl
      })) form.querySelector(`#${field}`).value = value || "";
      panel.querySelector("#asset-form-title").textContent = "Edit asset";
      panel.querySelector("#save-asset").textContent = "Save changes";
      cancelEdit.hidden = false;
      formMessage.textContent = "Update this asset and save your changes.";
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      form.querySelector("#asset-name").focus();
      return;
    }
    if (deleteButton) {
      const assetIndex = assetRecords.findIndex((record) => record.id === deleteButton.dataset.deleteAsset);
      if (assetIndex < 0 || !window.confirm(`Delete "${assetRecords[assetIndex].name}"?`)) return;
      const [deletedAsset] = assetRecords.splice(assetIndex, 1);
      const saved = persistAssets();
      if (editingAssetId === deletedAsset.id) resetAssetForm();
      formMessage.textContent = saved ? "Asset deleted." : "Couldn't save the deletion in this browser.";
      renderAssetList();
    }
  });

  for (const filter of [typeFilter, campaignFilter, encounterFilter]) filter.addEventListener("change", renderAssetList);
  search.addEventListener("input", renderAssetList);
  renderAssetList();
}

drawTabs();
drawPanel();
updateProgress();
