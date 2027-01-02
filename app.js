const initialActs = [
  {
    title: "Waterdeep to the North",
    summary: "The party brings a valuable cargo north from Waterdeep. A winter procession, a quiet inn, and a doomed voyage set the campaign in motion—and pass an unfinished destiny to the PCs.",
    thread: "Shape the transition from the shipwreck into the rescue at sea, and decide which details should remain mysteries for now.",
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
    thread: "Clarify the rescue, the inn's protective shroud, and how the tarot cards guide—but do not solve—the escape.",
    encounters: [["Rescue at Sea", "The survivors are found by an unexpected vessel."], ["The Inn at the Edge", "A refuge with a dangerous secret offers the party shelter."], ["Night Attack", "An assault forces the party to choose whom to trust."], ["The Witch's Road", "A blindfolded passage offers a route out at a cost."], ["The Coven's Lair", "An alternate-world crawl conceals the source of the threat."]]
  },
  {
    title: "Bryn Shander & the Dragon",
    summary: "The survivors cross a frozen wilderness toward Bryn Shander, uncovering the Frostmaiden's hand and a dragon siege that will demand a hard choice.",
    thread: "Connect the village clues, the march through the pass, and the dragon's vulnerabilities to the party's choices in Bryn Shander.",
    encounters: [["Frozen Village", "Ice zombies and a devastated settlement offer clues about the winter's reach."], ["The Pass", "A horde attack reveals the danger is greater than the coven."], ["A Night in the Blizzard", "A desperate camp tests the party's endurance."], ["Bryn Shander Under Siege", "Allies and civilians are caught in the dragon's attack."], ["The Crossroads Ballista", "The party can exploit the wounded dragon's recklessness."]]
  },
  {
    title: "Onward North",
    summary: "With the first form of the dragon defeated, the party gathers allies and travels north—where a weakened enemy and a hidden trap await.",
    thread: "Decide which allies answer the call, and seed fair clues about the trap before the party reaches the Dreaded City.",
    encounters: [["Friends in Need", "A new threat forces the party to protect the people they have just met."], ["The Call to Arms", "The party chooses where to send word and which allies to gather."], ["Journey to the Dreaded City", "A dangerous trek raises the stakes before the next confrontation."], ["The Dreaded City", "Quiet streets and a weakened dragon offer an apparent opportunity."], ["The Walkway Trap", "The Frostmaiden's arrival turns the city's narrow paths into a battleground."]]
  },
  {
    title: "Dreaded City",
    summary: "The dragon's city is not as abandoned as it first appears. A goblin king, a demon alliance, and the dragon's second fall shape the act's climax.",
    thread: "Plan the reveal of the demon forces and how the party can sever the connection keeping them in the world.",
    encounters: [["A City Under Watch", "Sparse patrols conceal the strength of the forces holding the city."], ["The Harper's Warning", "An ally's retreat reveals that the expected rescue has become a trap."], ["The Goblin King's Bargain", "The party learns who commands the army and what sustains it."], ["Demon Horde", "The enemy's true scale becomes impossible to ignore."], ["Fall of the Second Form", "The party confronts the dragon and changes the balance of the campaign."]]
  },
  {
    title: "To the Ice Barrier",
    summary: "A journey toward the barrier brings an uneasy dragon ally, ancient giant challenges, and the promise of a vessel capable of crossing the frozen frontier.",
    thread: "Resolve the giants' change of heart and place clues to the vessel and the rime across the route north.",
    encounters: [["The Rider in the Ice", "The dragon recognizes the party and returns a weapon swallowed at sea."], ["The Giants' Challenges", "Combat, story, and riddle tests decide whether the giants will help."], ["The Frozen Spelljammer", "A stranded vessel holds the key to crossing the barrier."], ["The Rime", "The party must discover the words or means to pass through the ice."], ["The Frostmaiden's Palace", "A vision and a new threshold lead into the final act."]]
  },
  {
    title: "The Frostmaiden's Palace",
    summary: "The party enters Auril's stronghold for the final confrontation, the breaking of the curse, and a chance to end the winter's grip.",
    thread: "Outline the palace's exploration, the final confrontation, and what freedom from the ring changes in the world.",
    encounters: [["The Palace Threshold", "The party enters a place shaped by the Frostmaiden's power."], ["Palace Exploration", "Find paths, revelations, and leverage within the frozen stronghold."], ["Fall from Grace", "The Frostmaiden's third form brings the final confrontation."], ["Broken Curse", "The party faces the consequences of freeing the ring-bearer."], ["After the Thaw", "Resolve the campaign's immediate aftermath and lasting choices."]]
  }
];

const defaultCampaignId = "trial-of-the-frost-maiden";
const defaultCampaignName = "Trial of the Frost Maiden";
const defaultGroup = "Main";
const defaultAboutText = "A living home for the story, its people, places, and turning points. Follow the thread—or jump to wherever inspiration takes you.";
const campaignStorageKey = "frost-maiden-guide-campaigns-v1";
const activeCampaignStorageKey = "frost-maiden-guide-active-campaign-v1";
const assetStorageKey = "frost-maiden-guide-assets-v1";
const encounterSeedStorageKey = "frost-maiden-guide-encounters-seeded-v1";
const legacySummaryStorageKey = "frost-maiden-guide-summaries-v1";
const legacyStatusStorageKey = "frost-maiden-guide-status-v1";
const statusOptions = ["Needs outline", "Draft", "Needs revision", "Ready"];
const assetTypes = ["Encounter", "Note", "Map", "NPC", "Treasure", "Monster", "Equipment", "Spell", "Miniature", "Audio", "Video", "Other"];
const statLineFields = [
  ["kind", "Size, type & alignment", "e.g. Medium humanoid, neutral good"],
  ["ac", "Armor Class", "e.g. 15 (chain shirt)"],
  ["hp", "Hit Points", "e.g. 27 (5d8 + 5)"],
  ["speed", "Speed", "e.g. 30 ft."],
  ["cr", "Challenge", "e.g. 2 (450 XP)"],
  ["saves", "Saving throws", "e.g. Wis +4"],
  ["skills", "Skills", "e.g. Perception +4"],
  ["senses", "Senses", "e.g. darkvision 60 ft."],
  ["languages", "Languages", "e.g. Common, Elvish"]
];
const statBlockTypes = ["NPC", "Monster"];
const statAbilities = ["str", "dex", "con", "int", "wis", "cha"];
const statBlockFields = [["traits", "Traits"], ["actions", "Actions"], ["reactions", "Reactions"]];
const tabs = document.querySelector("#act-tabs");
const panel = document.querySelector("#act-panel");
const authLoading = document.querySelector("#auth-loading");
const authPanel = document.querySelector("#auth-panel");
const authForm = document.querySelector("#auth-form");
const authMessage = document.querySelector("#auth-message");
const userControls = document.querySelector("#user-controls");
const mainContent = document.querySelector("#home");
const cloudOwnerStorageKey = "frost-maiden-guide-cloud-owner-v1";
const supabaseConfig = window.CAMPAIGN_GUIDE_SUPABASE;
const supabaseClient = window.supabase?.createClient && supabaseConfig?.url && supabaseConfig?.publishableKey
  ? window.supabase.createClient(supabaseConfig.url, supabaseConfig.publishableKey)
  : null;
let campaignStorageError = false;
let assetStorageError = false;
let editingAssetId = null;
let editingCampaignId = null;
const deletingCampaignIds = new Set();
let campaignActTitleDrafts = new Map();
let currentTabKey = "campaign";
let selectedGroup = defaultGroup;
let selectedMapId = "";
let mapEncounterFilter = "";
let currentUser = null;
let cloudReady = false;
let cloudLoadPromise = null;
let cloudSaveTimer = null;
let cloudSaveQueue = Promise.resolve();
let syncedRecords = { campaigns: new Map(), acts: new Map(), assets: new Map(), assignments: new Map() };
let localBackupKey = "";
let localDataExistedAtStartup = false;
let aboutText = defaultAboutText;
let syncedAboutText = defaultAboutText;
try {
  localDataExistedAtStartup = Boolean(localStorage.getItem(campaignStorageKey) || localStorage.getItem(assetStorageKey));
} catch {
  campaignStorageError = true;
  assetStorageError = true;
}

function createId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
    const random = crypto.getRandomValues(new Uint8Array(1))[0] % 16;
    return (character === "x" ? random : (random & 0x3) | 0x8).toString(16);
  });
}

function readLegacyObject(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function createInitialCampaign() {
  const legacySummaries = readLegacyObject(legacySummaryStorageKey);
  return {
    id: defaultCampaignId,
    name: defaultCampaignName,
    summary: "A cargo run north from Waterdeep becomes a struggle to survive Auril's endless winter, uncover the fate of a cursed ring, and reach the Frostmaiden's palace.",
    actCount: initialActs.length,
    acts: initialActs.map((act, index) => ({
      id: `act-${index + 1}`,
      title: act.title,
      summary: legacySummaries[index] ?? act.summary,
      thread: act.thread
    }))
  };
}

function loadCampaigns() {
  try {
    const stored = localStorage.getItem(campaignStorageKey);
    if (stored) {
      const saved = JSON.parse(stored);
      if (Array.isArray(saved)) {
        const valid = saved.filter((campaign) => campaign && typeof campaign.id === "string" && typeof campaign.name === "string" && Array.isArray(campaign.acts));
        if (saved.length === 0 && localStorage.getItem(cloudOwnerStorageKey)) return [];
        if (valid.length) {
          if (!localStorage.getItem(cloudOwnerStorageKey) && !valid.some((campaign) => campaign.id === defaultCampaignId)) valid.unshift(createInitialCampaign());
          valid.forEach((campaign) => {
            campaign.acts = campaign.acts.map((act, index) => ({
              id: typeof act.id === "string" ? act.id : `act-${index + 1}`,
              title: typeof act.title === "string" ? act.title : `Act ${index + 1}`,
              summary: typeof act.summary === "string" ? act.summary : "",
              thread: typeof act.thread === "string" ? act.thread : ""
            }));
            campaign.actCount = Number.isInteger(campaign.actCount)
              ? Math.max(1, Math.min(20, campaign.actCount))
              : campaign.acts.length;
            while (campaign.acts.length < campaign.actCount) {
              const index = campaign.acts.length;
              campaign.acts.push({ id: `act-${index + 1}`, title: `Act ${index + 1}`, summary: "", thread: "" });
            }
          });
          return valid;
        }
      }
      campaignStorageError = true;
    }
  } catch {
    campaignStorageError = true;
  }
  return [createInitialCampaign()];
}

const campaigns = loadCampaigns();

function persistCampaigns() {
  let saved = true;
  try {
    localStorage.setItem(campaignStorageKey, JSON.stringify(campaigns));
    campaignStorageError = false;
  } catch {
    campaignStorageError = true;
    saved = false;
  }
  scheduleCloudSave();
  return saved;
}

function getCampaign(id) {
  return campaigns.find((campaign) => campaign.id === id);
}

function readActiveCampaignId() {
  try {
    const saved = localStorage.getItem(activeCampaignStorageKey);
    return activeCampaigns().some((campaign) => campaign.id === saved) ? saved : activeCampaigns()[0]?.id || "";
  } catch {
    return activeCampaigns()[0]?.id || "";
  }
}

let activeCampaignId = readActiveCampaignId();

function getActiveCampaign() {
  return activeCampaigns().find((campaign) => campaign.id === activeCampaignId) || activeCampaigns()[0];
}

function activeCampaigns() {
  return campaigns.filter((campaign) => !campaign.isArchived);
}

function visibleAssets() {
  return assetRecords;
}

function getActCount(campaign) {
  return Number.isInteger(campaign.actCount) ? campaign.actCount : campaign.acts.length;
}

function createLegacyCampaign(name) {
  const id = createId();
  const campaign = {
    id,
    name,
    summary: "Imported from assets saved in an earlier version.",
    actCount: 1,
    acts: [{ id: "act-1", title: "Act 1", summary: "", thread: "" }]
  };
  campaigns.push(campaign);
  return campaign;
}

function loadAssets() {
  try {
    const saved = JSON.parse(localStorage.getItem(assetStorageKey) || "[]");
    if (Array.isArray(saved)) return saved.filter((asset) => asset && typeof asset === "object");
    assetStorageError = true;
  } catch {
    assetStorageError = true;
  }
  return [];
}

const assetRecords = loadAssets().map((asset) => {
  if (Array.isArray(asset.assignments)) return asset;
  const oldCampaignName = typeof asset.campaign === "string" ? asset.campaign : defaultCampaignName;
  const campaign = getCampaign(asset.campaignId) || campaigns.find((item) => item.name.toLowerCase() === oldCampaignName.toLowerCase()) || createLegacyCampaign(oldCampaignName);
  let actIndex = Number.isInteger(asset.actIndex) ? asset.actIndex : null;
  if (actIndex === null && typeof asset.encounter === "string") {
    const oldAct = asset.encounter.match(/^Act (\d+) · /);
    if (oldAct) actIndex = Number(oldAct[1]) - 1;
  }
  return {
    ...asset,
    id: typeof asset.id === "string" ? asset.id : createId(),
    assignments: [{ id: createId(), campaignId: campaign.id, actIndex, encounter: typeof asset.encounter === "string" ? asset.encounter.replace(/^Act \d+ · /, "") : "" }],
    group: typeof asset.group === "string" && asset.group.trim() ? asset.group.trim() : defaultGroup,
    actIndex,
    encounter: typeof asset.encounter === "string" ? asset.encounter.replace(/^Act \d+ · /, "") : "",
    text: typeof asset.text === "string" ? asset.text : "",
    status: statusOptions.includes(asset.status) ? asset.status : "Needs outline"
  };
});

const legacyStatuses = readLegacyObject(legacyStatusStorageKey);
let encountersSeeded = false;
try {
  encountersSeeded = localStorage.getItem(encounterSeedStorageKey) === "true";
} catch {
  assetStorageError = true;
}
if (!encountersSeeded) {
  initialActs.forEach((act, actIndex) => {
    act.encounters.forEach(([name, text], encounterIndex) => {
      const seedKey = `initial-encounter-${actIndex}-${encounterIndex}`;
      if (assetRecords.some((asset) => asset.seedKey === seedKey)) return;
      assetRecords.push({
        id: seedKey,
        seedKey,
        name,
        type: "Encounter",
        assignments: [{ id: createId(), campaignId: defaultCampaignId, actIndex, encounter: "" }],
        group: defaultGroup,
        actIndex,
        encounter: "",
        text,
        status: legacyStatuses[`${actIndex}-${encounterIndex}`] || "Needs outline",
        audioUrl: "",
        videoUrl: "",
        imageUrl: ""
      });
    });
  });
  if (persistAssets()) {
    try {
      localStorage.setItem(encounterSeedStorageKey, "true");
    } catch {
      assetStorageError = true;
    }
  }
}
persistCampaigns();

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
  let saved = true;
  try {
    localStorage.setItem(assetStorageKey, JSON.stringify(assetRecords));
    assetStorageError = false;
  } catch {
    assetStorageError = true;
    saved = false;
  }
  scheduleCloudSave();
  return saved;
}

function setSyncStatus(message, state = "") {
  const status = document.querySelector("#sync-status");
  if (!status) return;
  status.textContent = message;
  status.dataset.state = state;
}

function showAuthMessage(message, isError = false) {
  authMessage.textContent = message;
  authMessage.dataset.state = isError ? "error" : "info";
}

function showSignIn() {
  authLoading.hidden = true;
  authPanel.hidden = false;
}

function hasUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function campaignRows() {
  return campaigns.map((campaign) => ({
    id: campaign.id,
    owner_id: currentUser.id,
    name: campaign.name,
    summary: campaign.summary || "",
    act_count: getActCount(campaign),
    is_archived: Boolean(campaign.isArchived)
  }));
}

function actRows() {
  return campaigns.flatMap((campaign) => campaign.acts.map((act, index) => ({
    id: act.id,
    campaign_id: campaign.id,
    position: index + 1,
    title: act.title,
    summary: act.summary || "",
    thread: act.thread || ""
  })));
}

function assetRows() {
  return assetRecords.map((asset) => ({
    id: asset.id,
    owner_id: currentUser.id,
    name: asset.name,
    asset_type: assetTypes.includes(asset.type) ? asset.type : "Other",
    asset_group: asset.group || defaultGroup,
    description: asset.text || "",
    status: statusOptions.includes(asset.status) ? asset.status : "Needs outline",
    audio_url: asset.audioUrl || "",
    video_url: asset.videoUrl || "",
    image_url: asset.imageUrl || "",
    stats: asset.stats || {}
  }));
}

function assignmentRows() {
  return assetRecords.flatMap((asset) => asset.assignments.map((assignment) => ({
    id: assignment.id,
    asset_id: asset.id,
    campaign_id: assignment.campaignId,
    act_position: Number.isInteger(assignment.actIndex) ? assignment.actIndex + 1 : null,
    encounter: assignment.encounter || "",
    sort_order: Number.isInteger(assignment.sortOrder) ? assignment.sortOrder : null
  })));
}

function recordSignature(row) {
  return JSON.stringify(row);
}

async function upsertChangedRows(table, rows, baseline) {
  const changedRows = rows.filter((row) => baseline.get(row.id) !== recordSignature(row));
  for (let offset = 0; offset < changedRows.length; offset += 500) {
    const batch = changedRows.slice(offset, offset + 500);
    const { error } = await supabaseClient.from(table).upsert(batch, { onConflict: "id" });
    if (error) throw error;
    batch.forEach((row) => baseline.set(row.id, recordSignature(row)));
  }
}

async function fetchAllRows(table) {
  const rows = [];
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabaseClient
      .from(table)
      .select("*")
      .order("created_at", { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < pageSize) return rows;
  }
}

function rememberSyncedRows() {
  syncedRecords = {
    campaigns: new Map(campaignRows().map((row) => [row.id, recordSignature(row)])),
    acts: new Map(actRows().map((row) => [row.id, recordSignature(row)])),
    assets: new Map(assetRows().map((row) => [row.id, recordSignature(row)])),
    assignments: new Map(assignmentRows().map((row) => [row.id, recordSignature(row)]))
  };
}

async function syncCloudChanges() {
  if (!cloudReady || !currentUser) return false;
  setSyncStatus("Syncing changes…", "syncing");
  try {
    await upsertChangedRows("campaigns", campaignRows(), syncedRecords.campaigns);
    await upsertChangedRows("campaign_acts", actRows(), syncedRecords.acts);
    await upsertChangedRows("shared_assets", assetRows(), syncedRecords.assets);
    await upsertChangedRows("asset_assignments", assignmentRows(), syncedRecords.assignments);
    const assignmentIds = new Set(assignmentRows().map((row) => row.id));
    const deletedAssignments = [...syncedRecords.assignments.keys()].filter((id) => !assignmentIds.has(id));
    for (let offset = 0; offset < deletedAssignments.length; offset += 100) {
      const batch = deletedAssignments.slice(offset, offset + 100);
      const { error } = await supabaseClient.from("asset_assignments").delete().in("id", batch);
      if (error) throw error;
      batch.forEach((id) => syncedRecords.assignments.delete(id));
    }
    if (aboutText !== syncedAboutText) {
      const savedAbout = aboutText;
      const { error } = await supabaseClient.from("account_settings").upsert(
        { id: currentUser.id, about_text: savedAbout }, { onConflict: "id" }
      );
      if (error) throw error;
      syncedAboutText = savedAbout;
    }

    const currentAssetIds = new Set(assetRecords.map((asset) => asset.id));
    const deletedIds = [...syncedRecords.assets.keys()].filter((id) => !currentAssetIds.has(id));
    for (let offset = 0; offset < deletedIds.length; offset += 100) {
      const batch = deletedIds.slice(offset, offset + 100);
      const { error } = await supabaseClient.from("shared_assets").delete().in("id", batch);
      if (error) throw error;
      batch.forEach((id) => syncedRecords.assets.delete(id));
    }
    setSyncStatus("Saved to Supabase", "success");
    return true;
  } catch (error) {
    console.error("Supabase sync failed:", error);
    setSyncStatus(`Cloud save failed: ${error.message || "Please retry."}`, "error");
    return false;
  }
}

function scheduleCloudSave() {
  if (!cloudReady || !currentUser) return;
  setSyncStatus("Changes queued for cloud sync…", "syncing");
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(() => {
    cloudSaveQueue = cloudSaveQueue.then(syncCloudChanges);
  }, 600);
}

function remapLocalIds() {
  const campaignIdMap = new Map();
  const previousActiveCampaignId = activeCampaignId;
  campaigns.forEach((campaign) => {
    const previousId = campaign.id;
    if (!hasUuid(campaign.id)) campaign.id = createId();
    campaignIdMap.set(previousId, campaign.id);
    campaign.acts.forEach((act) => {
      if (!hasUuid(act.id)) act.id = createId();
    });
  });
  assetRecords.forEach((asset) => {
    asset.assignments.forEach((assignment) => {
      assignment.campaignId = campaignIdMap.get(assignment.campaignId) || assignment.campaignId;
      if (!hasUuid(assignment.id)) assignment.id = createId();
    });
    if (!hasUuid(asset.id)) asset.id = createId();
  });
  activeCampaignId = campaignIdMap.get(previousActiveCampaignId) || campaigns[0].id;
}

function downloadLocalBackup() {
  if (!localBackupKey) return;
  const backup = localStorage.getItem(localBackupKey);
  if (!backup) return;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([backup], { type: "application/json" }));
  link.download = "frost-maiden-local-backup.json";
  link.click();
  URL.revokeObjectURL(link.href);
}

function resetLocalDataToStarter() {
  localStorage.removeItem(legacySummaryStorageKey);
  localStorage.removeItem(legacyStatusStorageKey);
  campaigns.splice(0, campaigns.length, createInitialCampaign());
  assetRecords.splice(0, assetRecords.length, ...initialActs.flatMap((act, actIndex) =>
    act.encounters.map(([name, text], encounterIndex) => {
      const seedKey = `initial-encounter-${actIndex}-${encounterIndex}`;
      return {
        id: seedKey,
        seedKey,
        name,
        type: "Encounter",
        assignments: [{ id: createId(), campaignId: defaultCampaignId, actIndex, encounter: "" }],
        group: defaultGroup,
        actIndex,
        encounter: "",
        text,
        status: "Needs outline",
        audioUrl: "",
        videoUrl: "",
        imageUrl: ""
      };
    })
  ));
  activeCampaignId = defaultCampaignId;
  selectedGroup = defaultGroup;
}

function preserveLocalDataBeforeCloudLoad(userId) {
  let existingOwner;
  try {
    existingOwner = localStorage.getItem(cloudOwnerStorageKey) || "";
    localBackupKey = `frost-maiden-guide-local-backup-${userId}`;
    const downloadButton = document.querySelector("#download-local-backup");
    downloadButton.hidden = !localStorage.getItem(localBackupKey);
    if (existingOwner === userId) return false;
    if (existingOwner && existingOwner !== userId) {
      localStorage.removeItem(campaignStorageKey);
      localStorage.removeItem(assetStorageKey);
      localStorage.removeItem(activeCampaignStorageKey);
      localBackupKey = "";
      return false;
    }
    if (!localDataExistedAtStartup) return false;
    const localCampaigns = localStorage.getItem(campaignStorageKey);
    const localAssets = localStorage.getItem(assetStorageKey);
    if (!localCampaigns && !localAssets) return false;
    localStorage.setItem(localBackupKey, JSON.stringify({
      savedAt: new Date().toISOString(),
      previousOwner: existingOwner || null,
      campaigns: localCampaigns ? JSON.parse(localCampaigns) : [],
      assets: localAssets ? JSON.parse(localAssets) : []
    }));
    document.querySelector("#download-local-backup").hidden = false;
    return true;
  } catch (error) {
    throw new Error(`Could not preserve this browser's saved data before loading cloud data: ${error.message}`);
  }
}

function cacheCloudData() {
  try {
    localStorage.setItem(campaignStorageKey, JSON.stringify(campaigns));
    localStorage.setItem(assetStorageKey, JSON.stringify(assetRecords));
    localStorage.setItem(activeCampaignStorageKey, activeCampaignId);
    localStorage.setItem(cloudOwnerStorageKey, currentUser.id);
    return true;
  } catch (error) {
    campaignStorageError = true;
    assetStorageError = true;
    console.error("Could not cache cloud data in this browser:", error);
    return false;
  }
}

function pendingImportStorageKey(userId) {
  return `frost-maiden-guide-pending-import-${userId}`;
}

async function importBrowserData(userId) {
  remapLocalIds();
  if (!cacheCloudData()) throw new Error("The browser could not save a safe copy before importing. Free up browser storage and retry.");
  const pendingKey = pendingImportStorageKey(userId);
  try {
    localStorage.setItem(pendingKey, "true");
  } catch (error) {
    throw new Error(`Could not record import progress in this browser: ${error.message}`);
  }
  syncedRecords = { campaigns: new Map(), acts: new Map(), assets: new Map(), assignments: new Map() };
  await upsertChangedRows("campaigns", campaignRows(), syncedRecords.campaigns);
  await upsertChangedRows("campaign_acts", actRows(), syncedRecords.acts);
  await upsertChangedRows("shared_assets", assetRows(), syncedRecords.assets);
  await upsertChangedRows("asset_assignments", assignmentRows(), syncedRecords.assignments);
  rememberSyncedRows();
  localStorage.removeItem(pendingKey);
}

function setCampaignsFromCloud(campaignRowsFromCloud, actsFromCloud, assetsFromCloud, assignmentsFromCloud) {
  const actsByCampaign = new Map();
  actsFromCloud.forEach((act) => {
    if (!actsByCampaign.has(act.campaign_id)) actsByCampaign.set(act.campaign_id, []);
    actsByCampaign.get(act.campaign_id).push(act);
  });
  const loadedCampaigns = campaignRowsFromCloud.map((row) => {
    const savedActs = (actsByCampaign.get(row.id) || []).sort((left, right) => left.position - right.position);
    const actByPosition = new Map(savedActs.map((act) => [act.position, act]));
    const lastPosition = Math.max(Number(row.act_count) || 1, ...savedActs.map((act) => act.position));
    const acts = Array.from({ length: lastPosition }, (_, index) => {
      const savedAct = actByPosition.get(index + 1);
      return savedAct
        ? { id: savedAct.id, title: savedAct.title, summary: savedAct.summary, thread: savedAct.thread }
        : { id: createId(), title: `Act ${index + 1}`, summary: "", thread: "" };
    });
    return {
      id: row.id,
      name: row.name,
      summary: row.summary || "",
      isArchived: row.is_archived === true,
      actCount: Math.max(1, Math.min(20, Number(row.act_count) || 1)),
      acts
    };
  });
  const loadedAssets = assetsFromCloud.map((row) => ({
    id: row.id,
    assignments: assignmentsFromCloud.filter((assignment) => assignment.asset_id === row.id).map((assignment) => ({
      id: assignment.id, campaignId: assignment.campaign_id,
      actIndex: Number.isInteger(assignment.act_position) ? assignment.act_position - 1 : null,
      encounter: assignment.encounter || "",
      sortOrder: Number.isInteger(assignment.sort_order) ? assignment.sort_order : null
    })),
    group: row.asset_group,
    name: row.name,
    type: row.asset_type,
    text: row.description || "",
    status: row.status,
    audioUrl: row.audio_url || "",
    videoUrl: row.video_url || "",
    imageUrl: row.image_url || "",
    stats: row.stats || {}
  }));
  campaigns.splice(0, campaigns.length, ...loadedCampaigns);
  assetRecords.splice(0, assetRecords.length, ...loadedAssets);
  if (!activeCampaigns().some((campaign) => campaign.id === activeCampaignId)) activeCampaignId = activeCampaigns()[0]?.id || "";
  selectedGroup = defaultGroup;
}

async function connectUserToCloud(user) {
  if (cloudLoadPromise) return cloudLoadPromise;
  cloudLoadPromise = (async () => {
    currentUser = user;
    cloudReady = false;
    document.querySelector("#retry-connection").hidden = true;
    authPanel.hidden = true;
    authLoading.hidden = false;
    authLoading.textContent = "Loading your private campaign data…";
    mainContent.hidden = true;
    userControls.hidden = true;
    showAuthMessage("Loading your private campaign data…");
    try {
      const [cloudCampaigns, cloudActs, cloudAssets, settings, cloudAssignments] = await Promise.all([
        fetchAllRows("campaigns"),
        fetchAllRows("campaign_acts"),
        fetchAllRows("shared_assets"),
        fetchAllRows("account_settings"),
        fetchAllRows("asset_assignments")
      ]);
      aboutText = settings[0]?.about_text ?? defaultAboutText;
      syncedAboutText = aboutText;
      document.querySelector("#about-text").textContent = aboutText;
      const pendingImport = localStorage.getItem(pendingImportStorageKey(user.id)) === "true";
      if (!cloudCampaigns.length && (cloudActs.length || cloudAssignments.length)) {
        throw new Error("The database contains campaign records without a campaign. Please contact support before continuing.");
      }
      if (pendingImport) {
        await importBrowserData(user.id);
        setSyncStatus("Finished importing this browser's campaign data to Supabase", "success");
      } else if (!cloudCampaigns.length && !cloudAssets.length && !settings.length) {
        const existingOwner = localStorage.getItem(cloudOwnerStorageKey);
        if (existingOwner && existingOwner !== user.id) resetLocalDataToStarter();
        await importBrowserData(user.id);
        setSyncStatus("Imported this browser's campaign data to Supabase", "success");
      } else {
        const preserved = preserveLocalDataBeforeCloudLoad(user.id);
        setCampaignsFromCloud(cloudCampaigns, cloudActs, cloudAssets, cloudAssignments);
        const cached = cacheCloudData();
        rememberSyncedRows();
        if (!cached) setSyncStatus("Loaded cloud data, but could not update the browser cache", "error");
        else if (preserved) setSyncStatus("Loaded cloud data. This browser's earlier data is backed up locally.", "success");
        else setSyncStatus("Loaded your cloud campaign data", "success");
      }
      cloudReady = true;
      document.querySelector("#signed-in-email").textContent = user.email || "Signed in";
      userControls.hidden = false;
      authLoading.hidden = true;
      authPanel.hidden = true;
      mainContent.hidden = false;
      renderCurrentPage();
    } catch (error) {
      console.error("Could not load Supabase campaign data:", error);
      cloudReady = false;
      document.querySelector("#retry-connection").hidden = false;
      showSignIn();
      showAuthMessage(`Couldn't connect to your campaign database: ${error.message || "Unknown error"}`, true);
    }
  })().finally(() => {
    cloudLoadPromise = null;
  });
  return cloudLoadPromise;
}

async function initializeAuthentication() {
  if (!supabaseClient) {
    showSignIn();
    showAuthMessage("Supabase could not be initialized. Check the project URL, publishable key, and network connection.", true);
    return;
  }
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
      cloudReady = false;
      currentUser = null;
      try {
        localStorage.removeItem(campaignStorageKey);
        localStorage.removeItem(assetStorageKey);
        localStorage.removeItem(activeCampaignStorageKey);
        localStorage.removeItem(encounterSeedStorageKey);
        localStorage.removeItem(cloudOwnerStorageKey);
      } catch (error) {
        console.error("Could not clear the signed-out browser cache:", error);
      }
      window.location.reload();
      return;
    }
    if (session?.user && ["INITIAL_SESSION", "SIGNED_IN", "USER_UPDATED"].includes(event)) {
      setTimeout(() => void connectUserToCloud(session.user), 0);
    }
  });
  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    showSignIn();
    showAuthMessage(`Couldn't restore your sign-in: ${error.message}`, true);
    return;
  }
  if (data.session?.user) await connectUserToCloud(data.session.user);
  else showSignIn();
}

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) {
    showAuthMessage("Supabase is unavailable. Check your connection and reload the page.", true);
    return;
  }
  const action = event.submitter?.value;
  const email = document.querySelector("#auth-email").value.trim();
  const password = document.querySelector("#auth-password").value;
  authForm.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  showAuthMessage(action === "signup" ? "Creating your account…" : "Signing in…");
  try {
    const result = action === "signup"
      ? await supabaseClient.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}${window.location.pathname}` }
      })
      : await supabaseClient.auth.signInWithPassword({ email, password });
    if (result.error) throw result.error;
    if (action === "signup" && !result.data.session) {
      showAuthMessage("Check your email to confirm your account, then return here to sign in.");
    } else {
      showAuthMessage("Sign-in successful. Loading your campaign…");
    }
  } catch (error) {
    showAuthMessage(error.message || "Authentication failed. Please try again.", true);
  } finally {
    authForm.querySelectorAll("button").forEach((button) => { button.disabled = false; });
  }
});

document.querySelector("#retry-connection").addEventListener("click", () => {
  if (currentUser) void connectUserToCloud(currentUser);
});

document.querySelector("#sign-out").addEventListener("click", async () => {
  if (!supabaseClient) return;
  const signOutButton = document.querySelector("#sign-out");
  signOutButton.disabled = true;
  clearTimeout(cloudSaveTimer);
  cloudSaveQueue = cloudSaveQueue.then(syncCloudChanges);
  const saved = await cloudSaveQueue;
  if (!saved) {
    signOutButton.disabled = false;
    return;
  }
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    setSyncStatus(`Sign out failed: ${error.message}`, "error");
    signOutButton.disabled = false;
  }
});

document.querySelector("#download-local-backup").addEventListener("click", downloadLocalBackup);
const aboutForm = document.querySelector("#about-form");
const aboutEditor = document.querySelector("#about-editor");
document.querySelector("#edit-about").addEventListener("click", () => {
  aboutEditor.value = aboutText;
  aboutForm.hidden = false;
  document.querySelector("#edit-about").hidden = true;
  aboutEditor.focus();
});
document.querySelector("#cancel-about").addEventListener("click", () => {
  aboutForm.hidden = true;
  document.querySelector("#edit-about").hidden = false;
});
aboutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  aboutText = aboutEditor.value.trim();
  document.querySelector("#about-text").textContent = aboutText;
  aboutForm.hidden = true;
  document.querySelector("#edit-about").hidden = false;
  scheduleCloudSave();
});
initializeAuthentication().catch((error) => {
  console.error("Authentication initialization failed:", error);
  showSignIn();
  showAuthMessage(`Authentication could not be initialized: ${error.message || "Unknown error"}`, true);
});

function tabDefinitions() {
  const campaign = getActiveCampaign();
  return [
    { key: "campaign", label: "CAMPAIGN" },
    { key: "maps", label: "MAP VIEWER" },
    ...(campaign ? campaign.acts.slice(0, getActCount(campaign)).map((act, index) => ({ key: `act-${index}`, label: `ACT ${String(index + 1).padStart(2, "0")}` })) : []),
    { key: "builder", label: "CAMPAIGN BUILDER" },
    { key: "assets", label: "ASSETS" }
  ];
}

function drawTabs() {
  const definitions = tabDefinitions();
  tabs.innerHTML = definitions.map(({ key, label }) => `
    <button class="act-tab${key === "builder" || key === "assets" ? " utility-tab" : ""}" id="tab-${key}" type="button" role="tab" aria-controls="act-panel" aria-selected="${key === currentTabKey}" tabindex="${key === currentTabKey ? 0 : -1}" data-page-key="${key}">${label}</button>`).join("");
  tabs.querySelectorAll(".act-tab").forEach((tab) => {
    tab.addEventListener("click", () => openPage(tab.dataset.pageKey));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const selectedIndex = definitions.findIndex(({ key }) => key === currentTabKey);
      const next = event.key === "Home" ? 0 : event.key === "End" ? definitions.length - 1 : (selectedIndex + (event.key === "ArrowRight" ? 1 : -1) + definitions.length) % definitions.length;
      openPage(definitions[next].key);
      tabs.querySelector(`[data-page-key="${definitions[next].key}"]`).focus();
    });
  });
}

function openPage(key) {
  currentTabKey = key;
  drawTabs();
  if (!getActiveCampaign() && key !== "builder" && key !== "assets") {
    panel.innerHTML = `<div class="act-content"><p>No active campaigns. Create or restore one in Campaign Builder.</p></div>`;
    return;
  }
  if (key === "campaign") drawCampaignPage();
  else if (key === "maps") drawMapViewer();
  else if (key === "builder") drawCampaignBuilder();
  else if (key === "assets") drawAssetLibrary();
  else drawActPage(Number(key.slice(4)));
}

function groupNamesForCampaign(campaignId) {
  return [...new Set([defaultGroup, ...assetRecords
    .filter((asset) => asset.assignments.some((assignment) => assignment.campaignId === campaignId))
    .map((asset) => asset.group)
    .filter(Boolean)])].sort();
}

function assetsForCampaign(campaignId) {
  return assetRecords.filter((asset) => asset.assignments.some((assignment) => assignment.campaignId === campaignId));
}

function drawMapViewer() {
  const campaign = getActiveCampaign();
  if (!campaign) return;
  const maps = assetsForCampaign(campaign.id).filter((asset) => asset.type === "Map");
  const encounters = [...new Set(maps.flatMap((map) => map.assignments
    .filter((assignment) => assignment.campaignId === campaign.id)
    .map((assignment) => assignment.encounter).filter(Boolean)))].sort();
  if (!encounters.includes(mapEncounterFilter)) mapEncounterFilter = "";
  const selectedMap = maps.find((map) => map.id === selectedMapId);
  if (!selectedMap) selectedMapId = "";
  panel.setAttribute("aria-labelledby", "tab-maps");
  panel.innerHTML = `
    <div class="act-content map-viewer">
      <div class="act-heading"><div><p class="section-kicker">CAMPAIGN MATERIAL</p><h2>Map Viewer</h2><p>Maps use the image URL and campaign associations set in Assets. Pins are separate for each campaign.</p></div></div>
      <div class="campaign-toolbar">
        <label for="map-campaign">CAMPAIGN<select id="map-campaign">${activeCampaigns().map((item) => `<option value="${escapeHtml(item.id)}"${item.id === campaign.id ? " selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select></label>
        <label for="map-encounter-filter">ENCOUNTER<select id="map-encounter-filter"><option value="">All encounters</option>${encounters.map((name) => `<option value="${escapeHtml(name)}"${name === mapEncounterFilter ? " selected" : ""}>${escapeHtml(name)}</option>`).join("")}</select></label>
      </div>
      <div id="map-content"></div>
    </div>`;
  panel.querySelector("#map-campaign").addEventListener("change", (event) => {
    activeCampaignId = event.target.value;
    selectedMapId = "";
    mapEncounterFilter = "";
    try { localStorage.setItem(activeCampaignStorageKey, activeCampaignId); }
    catch { campaignStorageError = true; }
    drawTabs();
    updateOverview();
    drawMapViewer();
  });
  panel.querySelector("#map-encounter-filter").addEventListener("change", (event) => {
    mapEncounterFilter = event.target.value;
    selectedMapId = "";
    drawMapViewer();
  });
  const content = panel.querySelector("#map-content");
  if (selectedMap) {
    drawMapDetail(content, campaign, selectedMap);
    return;
  }
  const filtered = maps.filter((map) => !mapEncounterFilter || map.assignments.some((assignment) =>
    assignment.campaignId === campaign.id && assignment.encounter === mapEncounterFilter));
  content.innerHTML = filtered.length ? `<div class="map-list">${filtered.map((map) => {
    const locations = map.assignments.filter((assignment) => assignment.campaignId === campaign.id).map((assignment) => {
      const act = Number.isInteger(assignment.actIndex) ? campaign.acts[assignment.actIndex] : null;
      return [act ? `Act ${assignment.actIndex + 1}: ${act.title}` : "Campaign-wide", assignment.encounter].filter(Boolean).join(" · ");
    });
    return `<article class="map-list-item"><button type="button" class="associated-asset-link map-open" data-open-map="${escapeHtml(map.id)}">${escapeHtml(map.name)}</button><p>${escapeHtml(locations.join(" | "))}</p></article>`;
  }).join("")}</div>` : `<p class="asset-empty">${maps.length ? "No maps are associated with this encounter." : "No maps are assigned to this campaign. Add a Map asset and its image URL in Assets."}</p>`;
  content.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-map]");
    if (!button) return;
    selectedMapId = button.dataset.openMap;
    drawMapViewer();
    panel.querySelector("#map-title")?.focus();
  });
}

async function fetchMapPins(campaignId, mapId) {
  const pins = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await supabaseClient.from("map_pins").select("*")
      .eq("campaign_id", campaignId).eq("map_asset_id", mapId)
      .order("created_at", { ascending: true }).order("id", { ascending: true }).range(offset, offset + 499);
    if (error) throw error;
    pins.push(...data);
    if (data.length < 500) return pins;
  }
}

function drawMapDetail(container, campaign, map) {
  const url = safeHttpUrl(map.imageUrl);
  container.innerHTML = `<button type="button" class="text-button" id="map-back">← Back to maps</button>
    <h3 id="map-title" tabindex="-1">${escapeHtml(map.name)}</h3>
    ${url ? `<p class="field-help">Select a point on the map, then choose an asset and save the pin. Select a pin to edit it.</p>
      <div class="map-image-wrap"><img class="map-image" src="${escapeHtml(url)}" alt="${escapeHtml(map.name)}" draggable="false"><div id="map-markers"></div></div>
      <p class="map-image-error" hidden>Could not load this image. Check that the asset has a direct, publicly accessible image URL.</p>
      <div class="map-editor"><form id="map-pin-form">
        <h4 id="pin-form-title">Add a pin</h4>
        <label>Linked asset<select id="pin-asset" required><option value="">Choose an asset</option>${assetRecords.filter((asset) => asset.id !== map.id).map((asset) => `<option value="${escapeHtml(asset.id)}">${escapeHtml(asset.name)} (${escapeHtml(asset.type)})</option>`).join("")}</select></label>
        <div class="map-coordinates"><label>Horizontal position (%)<input id="pin-x" type="number" min="0" max="100" step="any" required></label><label>Vertical position (%)<input id="pin-y" type="number" min="0" max="100" step="any" required></label></div>
        <div class="map-actions"><button class="primary-button" type="submit" id="pin-save" disabled>Save pin</button><button type="button" class="text-button" id="pin-cancel" hidden>Cancel edit</button></div>
        <p id="pin-status" role="status">Loading pins…</p>
      </form><section><h4>Map pins</h4><div id="map-pin-list"></div></section></div>`
      : `<p class="asset-empty">This map needs an image URL. Edit its Map asset to add a direct image link.</p>`}`;
  container.querySelector("#map-back").addEventListener("click", () => {
    selectedMapId = "";
    drawMapViewer();
  });
  if (!url) return;

  const form = container.querySelector("#map-pin-form");
  const image = container.querySelector(".map-image");
  const status = container.querySelector("#pin-status");
  const save = container.querySelector("#pin-save");
  const xInput = container.querySelector("#pin-x");
  const yInput = container.querySelector("#pin-y");
  const targetInput = container.querySelector("#pin-asset");
  let pins = [];
  let editingPinId = "";
  let busy = false;
  image.addEventListener("error", () => { container.querySelector(".map-image-error").hidden = false; });
  image.addEventListener("click", (event) => {
    if (busy) return;
    const rect = image.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    xInput.value = String(Math.round(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * 10000) / 100);
    yInput.value = String(Math.round(Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)) * 10000) / 100);
    status.textContent = "Location selected. Choose an asset and save the pin.";
  });
  function resetForm() {
    form.reset();
    editingPinId = "";
    container.querySelector("#pin-form-title").textContent = "Add a pin";
    container.querySelector("#pin-cancel").hidden = true;
  }
  function renderPins() {
    const markers = container.querySelector("#map-markers");
    const list = container.querySelector("#map-pin-list");
    markers.innerHTML = pins.map((pin, index) => {
      const target = assetRecords.find((asset) => asset.id === pin.target_asset_id);
      return `<button type="button" class="map-marker" style="left:${Number(pin.x) * 100}%;top:${Number(pin.y) * 100}%" data-edit-pin="${escapeHtml(pin.id)}" aria-label="Edit pin ${index + 1}: ${escapeHtml(target?.name || "Asset unavailable")}">${index + 1}</button>`;
    }).join("");
    list.innerHTML = pins.length ? `<ol class="map-pin-list">${pins.map((pin, index) => {
      const target = assetRecords.find((asset) => asset.id === pin.target_asset_id);
      return `<li><span>${index + 1}. ${escapeHtml(target?.name || "Asset unavailable")}${target ? ` (${escapeHtml(target.type)})` : ""}</span><div class="map-actions"><button type="button" class="text-button" data-view-pin="${escapeHtml(pin.target_asset_id)}">View asset</button><button type="button" class="text-button" data-edit-pin="${escapeHtml(pin.id)}">Edit</button><button type="button" class="text-button" data-delete-pin="${escapeHtml(pin.id)}">Delete</button></div></li>`;
    }).join("")}</ol>` : `<p>No pins yet.</p>`;
  }
  async function loadPins(message = "") {
    try {
      const loaded = await fetchMapPins(campaign.id, map.id);
      if (!container.isConnected) return;
      pins = loaded;
      renderPins();
      status.textContent = message || "Select a location on the map or enter coordinates.";
      save.disabled = false;
    } catch (error) {
      if (!container.isConnected) return;
      console.error("Could not load map pins:", error);
      status.textContent = `${message ? `${message} ` : ""}Couldn't load pins: ${error.message || "Please retry."}`;
      save.disabled = true;
    }
  }
  async function changePin(action, successMessage) {
    if (busy) return;
    busy = true;
    container.querySelectorAll("button, select, input").forEach((element) => { element.disabled = true; });
    status.textContent = "Saving pin changes…";
    clearTimeout(cloudSaveTimer);
    let succeeded = false;
    cloudSaveQueue = cloudSaveQueue.then(async () => {
      if (!await syncCloudChanges()) throw new Error("Pending campaign changes could not be saved.");
      const { data, error } = await action();
      if (error) throw error;
      if (!data || data.length !== 1) throw new Error("The pin may have been removed elsewhere. Reload and retry.");
      succeeded = true;
    }).catch((error) => {
      console.error("Could not save map pin:", error);
      if (container.isConnected) status.textContent = `Couldn't save pin: ${error.message || "Please retry."}`;
    });
    await cloudSaveQueue;
    if (!container.isConnected) return;
    container.querySelectorAll("button, select, input").forEach((element) => { element.disabled = false; });
    busy = false;
    if (succeeded) {
      resetForm();
      await loadPins(successMessage);
    }
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const pin = { id: editingPinId || createId(), campaign_id: campaign.id, map_asset_id: map.id,
      target_asset_id: targetInput.value, x: Number(xInput.value) / 100, y: Number(yInput.value) / 100 };
    void changePin(() => editingPinId
      ? supabaseClient.from("map_pins").update({ target_asset_id: pin.target_asset_id, x: pin.x, y: pin.y })
        .eq("id", pin.id).eq("campaign_id", campaign.id).eq("map_asset_id", map.id).select("id")
      : supabaseClient.from("map_pins").insert(pin).select("id"), "Pin saved.");
  });
  container.querySelector("#pin-cancel").addEventListener("click", () => resetForm());
  container.addEventListener("click", (event) => {
    const view = event.target.closest("[data-view-pin]");
    if (view) { viewAsset(view.dataset.viewPin); return; }
    const edit = event.target.closest("[data-edit-pin]");
    if (edit) {
      const pin = pins.find((item) => item.id === edit.dataset.editPin);
      if (!pin) return;
      editingPinId = pin.id;
      targetInput.value = pin.target_asset_id;
      xInput.value = String(Number(pin.x) * 100);
      yInput.value = String(Number(pin.y) * 100);
      container.querySelector("#pin-form-title").textContent = "Edit pin";
      container.querySelector("#pin-cancel").hidden = false;
      status.textContent = "Select a new location or change the asset, then save.";
      targetInput.focus();
      return;
    }
    const remove = event.target.closest("[data-delete-pin]");
    if (remove && window.confirm("Delete this pin? The linked asset will remain in your library.")) {
      void changePin(() => supabaseClient.from("map_pins").delete()
        .eq("id", remove.dataset.deletePin).eq("campaign_id", campaign.id).eq("map_asset_id", map.id).select("id"), "Pin deleted.");
    }
  });
  void loadPins();
}

function matchingOrderAssignments(asset, campaignId, actIndex, encounter) {
  return asset.assignments.filter((assignment) => assignment.campaignId === campaignId
    && assignment.actIndex === actIndex
    && (encounter === null || assignment.encounter.trim().toLowerCase() === encounter.trim().toLowerCase()));
}

function orderedAssets(assets, campaignId, actIndex, encounter) {
  const rank = (asset) => Math.min(Infinity, ...matchingOrderAssignments(asset, campaignId, actIndex, encounter)
    .map((assignment) => Number.isInteger(assignment.sortOrder) ? assignment.sortOrder : Infinity));
  return [...assets].sort((left, right) => rank(left) - rank(right));
}

function orderButtons(asset, scope, index, length) {
  return `<span class="asset-order-controls">
    <button type="button" data-order-asset="${escapeHtml(asset.id)}" data-order-scope="${escapeHtml(scope)}" data-order-direction="-1" aria-label="Move ${escapeHtml(asset.name)} up"${index === 0 ? " disabled" : ""}>↑</button>
    <button type="button" data-order-asset="${escapeHtml(asset.id)}" data-order-scope="${escapeHtml(scope)}" data-order-direction="1" aria-label="Move ${escapeHtml(asset.name)} down"${index === length - 1 ? " disabled" : ""}>↓</button>
  </span>`;
}

function statBlock(stats = {}) {
  const lines = statLineFields.filter(([key]) => stats[key])
    .map(([key, label]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(stats[key])}</dd></div>`).join("");
  const abilities = statAbilities.filter((key) => stats[key]).map((key) => {
    const modifier = Math.floor((Number(stats[key]) - 10) / 2);
    return `<div><dt>${key.toUpperCase()}</dt><dd>${escapeHtml(String(stats[key]))} (${modifier >= 0 ? "+" : ""}${modifier})</dd></div>`;
  }).join("");
  const blocks = statBlockFields.filter(([key]) => stats[key])
    .map(([key, label]) => `<h4>${label}</h4><p>${escapeHtml(stats[key]).replace(/\n/g, "<br>")}</p>`).join("");
  if (!lines && !abilities && !blocks) return "";
  return `<details class="stat-block"><summary>Stat block</summary>
    ${abilities ? `<dl class="stat-abilities">${abilities}</dl>` : ""}
    ${lines ? `<dl class="stat-lines">${lines}</dl>` : ""}
    ${blocks}
  </details>`;
}

function statFieldsMarkup() {
  const lineInputs = statLineFields.map(([key, label, placeholder]) => `<label>${escapeHtml(label)}<input data-stat="${key}" maxlength="200" placeholder="${escapeHtml(placeholder)}"></label>`).join("");
  const abilityInputs = statAbilities.map((key) => `<label>${key.toUpperCase()}<input data-stat="${key}" type="number" min="1" max="30" step="1" inputmode="numeric"></label>`).join("");
  const blockInputs = statBlockFields.map(([key, label]) => `<label class="asset-field-wide">${label}<textarea data-stat="${key}" rows="3"></textarea></label>`).join("");
  const backgroundInput = `<label class="asset-field-wide">Background<textarea data-stat="background" rows="4" placeholder="History, motivations, secrets, and roleplaying notes."></textarea></label>`;
  return `<fieldset class="asset-field-wide stat-fields" id="stat-fields" hidden disabled><legend>Stat block</legend>
    <div class="stat-generator">
      <label><span id="gen-level-label">Level (required)</span><input id="gen-level" inputmode="numeric" maxlength="4" placeholder="e.g. 5"></label>
      <label>Class<select id="gen-class"><option value="">Random</option>${Object.keys(generatorClasses).map((name) => `<option>${name}</option>`).join("")}</select></label>
      <label><span id="gen-species-label">Species</span><select id="gen-species"><option value="">Random</option></select></label>
      <button type="button" id="gen-roll">🎲 Randomize</button>
    </div>
    <div class="stat-ability-fields">${abilityInputs}</div>
    <div class="asset-fields">${lineInputs}${blockInputs}${backgroundInput}</div>
  </fieldset>`;
}

const generatorSpecies = {
  Aasimar: { size: "Medium", speed: 30, senses: "darkvision 60 ft.", lang: "Celestial", trait: "Celestial Resistance. Resistance to necrotic and radiant damage.\nHealing Hands. Once per long rest, heal a creature by touch for a number of d4s equal to proficiency bonus." },
  Dragonborn: { size: "Medium", speed: 30, senses: "darkvision 60 ft.", lang: "Draconic", trait: "Breath Weapon. Exhale a 15-ft. cone; creatures make a Dex save (DC 8 + Con + proficiency) or take 1d10 damage of the ancestry's type.\nDamage Resistance. Resistance to the ancestry's damage type." },
  Dwarf: { size: "Medium", speed: 30, senses: "darkvision 120 ft.", lang: "Dwarvish", trait: "Dwarven Resilience. Resistance to poison damage; advantage on saves against being poisoned.\nStonecunning. Tremorsense 60 ft. on stone as a Bonus Action (limited uses)." },
  Elf: { size: "Medium", speed: 30, senses: "darkvision 60 ft.", lang: "Elvish", trait: "Fey Ancestry. Advantage on saves to avoid or end the charmed condition.\nTrance. Gains the benefits of a long rest in 4 hours." },
  Gnome: { size: "Small", speed: 30, senses: "darkvision 60 ft.", lang: "Gnomish", trait: "Gnomish Cunning. Advantage on Intelligence, Wisdom, and Charisma saving throws." },
  Goliath: { size: "Medium", speed: 35, senses: "", lang: "Giant", trait: "Powerful Build. Advantage on checks to end the grappled condition; counts as one size larger for carrying capacity.\nLarge Form. At 5th level, can become Large for 10 minutes." },
  Halfling: { size: "Small", speed: 30, senses: "", lang: "Halfling", trait: "Brave. Advantage on saves against being frightened.\nLuck. Reroll a 1 on the d20 for an attack, check, or save.\nHalfling Nimbleness. Can move through the space of larger creatures." },
  Human: { size: "Medium", speed: 30, senses: "", lang: "", trait: "Resourceful. Gains Heroic Inspiration after each long rest.\nSkillful. Proficiency in one extra skill." },
  Orc: { size: "Medium", speed: 30, senses: "darkvision 120 ft.", lang: "Orc", trait: "Adrenaline Rush. Dash as a Bonus Action and gain temporary hit points equal to proficiency bonus.\nRelentless Endurance. Once per long rest, drop to 1 hit point instead of 0." },
  Tiefling: { size: "Medium", speed: 30, senses: "darkvision 60 ft.", lang: "Infernal", trait: "Fiendish Legacy. Resistance to a damage type by legacy and a granted cantrip and spells.\nOtherworldly Presence. Knows the Thaumaturgy cantrip." }
};
const generatorClasses = {
  Barbarian: { die: 12, order: ["str", "con", "dex", "wis", "cha", "int"], saves: ["str", "con"], skills: ["Athletics", "Intimidation", "Perception", "Survival", "Nature", "Animal Handling"], weapon: ["Greataxe", "slashing", "str"], martial: true },
  Bard: { die: 8, order: ["cha", "dex", "con", "wis", "int", "str"], saves: ["dex", "cha"], skills: ["Performance", "Persuasion", "Deception", "Acrobatics", "Insight", "History"], weapon: ["Rapier", "piercing", "dex"], cast: "cha" },
  Cleric: { die: 8, order: ["wis", "con", "str", "cha", "dex", "int"], saves: ["wis", "cha"], skills: ["Insight", "Medicine", "Religion", "Persuasion", "History"], weapon: ["Mace", "bludgeoning", "str"], cast: "wis" },
  Druid: { die: 8, order: ["wis", "con", "dex", "int", "cha", "str"], saves: ["int", "wis"], skills: ["Nature", "Survival", "Perception", "Animal Handling", "Medicine"], weapon: ["Quarterstaff", "bludgeoning", "wis"], cast: "wis" },
  Fighter: { die: 10, order: ["str", "con", "dex", "wis", "cha", "int"], saves: ["str", "con"], skills: ["Athletics", "Intimidation", "Perception", "Survival", "Acrobatics", "History"], weapon: ["Longsword", "slashing", "str"], martial: true },
  Monk: { die: 8, order: ["dex", "wis", "con", "str", "int", "cha"], saves: ["str", "dex"], skills: ["Acrobatics", "Athletics", "Insight", "Stealth", "History", "Religion"], weapon: ["Unarmed Strike", "bludgeoning", "dex"], martial: true },
  Paladin: { die: 10, order: ["str", "cha", "con", "wis", "dex", "int"], saves: ["wis", "cha"], skills: ["Athletics", "Insight", "Intimidation", "Persuasion", "Religion", "Medicine"], weapon: ["Longsword", "slashing", "str"], martial: true, cast: "cha", half: true },
  Ranger: { die: 10, order: ["dex", "wis", "con", "str", "int", "cha"], saves: ["str", "dex"], skills: ["Stealth", "Survival", "Perception", "Nature", "Athletics", "Investigation"], weapon: ["Longbow", "piercing", "dex"], martial: true, cast: "wis", half: true },
  Rogue: { die: 8, order: ["dex", "con", "int", "cha", "wis", "str"], saves: ["dex", "int"], skills: ["Stealth", "Sleight of Hand", "Acrobatics", "Deception", "Perception", "Investigation", "Persuasion"], weapon: ["Shortsword", "piercing", "dex"] },
  Sorcerer: { die: 6, order: ["cha", "con", "dex", "wis", "int", "str"], saves: ["con", "cha"], skills: ["Arcana", "Persuasion", "Intimidation", "Deception", "Insight"], weapon: ["Dagger", "piercing", "dex"], cast: "cha" },
  Warlock: { die: 8, order: ["cha", "con", "dex", "wis", "int", "str"], saves: ["wis", "cha"], skills: ["Arcana", "Deception", "Intimidation", "History", "Investigation", "Religion"], weapon: ["Quarterstaff", "bludgeoning", "cha"], cast: "cha" },
  Wizard: { die: 6, order: ["int", "con", "dex", "wis", "cha", "str"], saves: ["int", "wis"], skills: ["Arcana", "History", "Investigation", "Insight", "Medicine", "Religion"], weapon: ["Dagger", "piercing", "dex"], cast: "int" }
};
const generatorSkillAbility = { Athletics: "str", Acrobatics: "dex", "Sleight of Hand": "dex", Stealth: "dex", Arcana: "int", History: "int", Investigation: "int", Nature: "int", Religion: "int", "Animal Handling": "wis", Insight: "wis", Medicine: "wis", Perception: "wis", Survival: "wis", Deception: "cha", Intimidation: "cha", Performance: "cha", Persuasion: "cha" };
const generatorSpells = [
  ["Cantrips", ["fire bolt", "guidance", "mage hand", "sacred flame", "vicious mockery", "eldritch blast", "shillelagh", "light"]],
  ["1st level", ["cure wounds", "shield", "healing word", "magic missile", "bless", "thunderwave", "sleep", "hex"]],
  ["2nd level", ["misty step", "hold person", "lesser restoration", "scorching ray", "invisibility"]],
  ["3rd level", ["fireball", "counterspell", "revivify", "fly", "dispel magic"]],
  ["4th level", ["banishment", "greater invisibility", "polymorph", "dimension door"]],
  ["5th level", ["cone of cold", "raise dead", "wall of force", "greater restoration"]]
];
const generatorMonsterTypes = ["Aberration", "Beast", "Celestial", "Construct", "Dragon", "Elemental", "Fey", "Fiend", "Giant", "Monstrosity", "Ooze", "Plant", "Undead"];
// [max HP, AC, attack bonus, damage per round, save DC] by CR, from the DMG monster benchmarks.
const generatorCrBenchmarks = {
  0: [6, 13, 3, 1, 13], "1/8": [35, 13, 3, 3, 13], "1/4": [49, 13, 3, 5, 13], "1/2": [70, 13, 3, 7, 13],
  1: [85, 13, 3, 12, 13], 2: [100, 13, 3, 18, 13], 3: [115, 13, 4, 24, 13], 4: [130, 14, 5, 30, 14],
  5: [145, 15, 6, 36, 15], 6: [160, 15, 6, 42, 15], 7: [175, 15, 6, 48, 15], 8: [190, 16, 7, 54, 16],
  9: [205, 16, 7, 60, 16], 10: [220, 17, 7, 66, 16], 11: [235, 17, 8, 72, 17], 12: [250, 17, 8, 78, 17],
  13: [265, 18, 8, 84, 18], 14: [280, 18, 8, 90, 18], 15: [295, 18, 8, 96, 18], 16: [310, 18, 9, 102, 18],
  17: [325, 19, 10, 108, 19], 18: [340, 19, 10, 114, 19], 19: [355, 19, 10, 120, 19], 20: [400, 19, 10, 132, 19],
  21: [445, 19, 11, 150, 20], 22: [490, 19, 11, 168, 20], 23: [535, 19, 11, 186, 20], 24: [580, 19, 12, 204, 21],
  25: [625, 19, 12, 222, 21], 26: [670, 19, 12, 240, 21], 27: [715, 19, 13, 258, 22], 28: [760, 19, 13, 276, 22],
  29: [805, 19, 13, 294, 22], 30: [850, 19, 14, 312, 23]
};
const generatorXp = { 0: 10, "1/8": 25, "1/4": 50, "1/2": 100, 1: 200, 2: 450, 3: 700, 4: 1100, 5: 1800, 6: 2300, 7: 2900, 8: 3900, 9: 5000, 10: 5900, 11: 7200, 12: 8400, 13: 10000, 14: 11500, 15: 13000, 16: 15000, 17: 18000, 18: 20000, 19: 22000, 20: 25000, 21: 33000, 22: 41000, 23: 50000, 24: 62000, 25: 75000, 26: 90000, 27: 105000, 28: 120000, 29: 135000, 30: 155000 };
const generatorAlignments = ["lawful good", "neutral good", "chaotic good", "lawful neutral", "neutral", "chaotic neutral", "lawful evil", "neutral evil", "chaotic evil", "unaligned"];
const generatorFirstNames = ["Arin", "Bryn", "Caldris", "Dara", "Eldon", "Fenna", "Garrick", "Hesper", "Isolde", "Jorun", "Kessa", "Lorcan", "Mira", "Nils", "Orla", "Perrin", "Quill", "Rhosyn", "Soren", "Thessaly", "Ulric", "Vesna", "Wren", "Yara"];
const generatorLastNames = ["Ashdown", "Brightwater", "Coldharbor", "Dunmere", "Frostmantle", "Greyfell", "Holloway", "Ironbark", "Longstride", "Northcott", "Stormrider", "Thornwood", "Whitlock"];
const generatorAdjectives = ["Ashen", "Feral", "Frostbound", "Gaunt", "Hollow", "Rimebacked", "Savage", "Shrouded", "Stormtouched", "Vile"];

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const shuffled = (list) => list.map((value) => [Math.random(), value]).sort((a, b) => a[0] - b[0]).map(([, value]) => value);
const signed = (value) => `${value >= 0 ? "+" : ""}${value}`;
const abilityMod = (score) => Math.floor((score - 10) / 2);

function parseGeneratorLevel(raw, isMonster) {
  const text = String(raw).trim();
  if (isMonster && /^(1\/8|1\/4|1\/2)$/.test(text)) return text;
  const value = Number(text);
  if (!text || !Number.isInteger(value)) return null;
  return value >= (isMonster ? 0 : 1) && value <= (isMonster ? 30 : 20) ? value : null;
}

function crNumber(cr) {
  return typeof cr === "string" ? Number(cr.split("/")[0]) / Number(cr.split("/")[1]) : cr;
}

function proficiencyBonus(level) {
  return 2 + Math.floor((Math.max(level, 1) - 1) / 4);
}

function rollAbilities(order, extraPoints) {
  const scores = {};
  // Standard array with the lower slots lightly shuffled so siblings differ.
  const array = [15, 14, 13, 12, 10, 8];
  const tail = shuffled(order.slice(2));
  [...order.slice(0, 2), ...tail].forEach((key, index) => { scores[key] = array[index]; });
  for (let points = extraPoints, index = 0; points > 0; index += 1) {
    const key = order[index % 2];
    const gain = Math.min(points, 20 - scores[key]);
    if (gain > 0) { scores[key] += gain; points -= gain; }
    else if (index > 3) break;
  }
  return scores;
}

function diceExpression(total, sides, mod) {
  const dice = Math.max(1, Math.round((total - mod) / ((sides + 1) / 2)));
  return { dice, text: `${dice}d${sides}${mod ? ` ${mod > 0 ? "+" : "-"} ${Math.abs(mod)}` : ""}` };
}

function generateStatBlock({ level, isMonster, className, species }) {
  const cls = generatorClasses[className] || generatorClasses[pick(Object.keys(generatorClasses))];
  const chosenClass = Object.keys(generatorClasses).find((key) => generatorClasses[key] === cls);
  const isCr = isMonster;
  const cr = isCr ? level : null;
  const numericLevel = isCr ? Math.max(Math.round(crNumber(cr)), 1) : level;
  const prof = proficiencyBonus(isCr && crNumber(cr) < 1 ? 1 : numericLevel);
  const bench = isCr ? generatorCrBenchmarks[cr] : null;
  const asiPoints = isCr ? Math.min(Math.floor(numericLevel / 3) * 2 + (numericLevel >= 5 ? 2 : 0), 20)
    : [4, 8, 12, 16, 19].filter((at) => numericLevel >= at).length * 2;
  const scores = rollAbilities(cls.order, asiPoints);
  const primary = cls.weapon[2];
  if (isCr) {
    // Tune the chosen attack stat so the attack bonus matches the CR benchmark.
    scores[primary] = Math.min(30, Math.max(scores[primary], 10 + 2 * Math.max(bench[2] - prof, 0)));
    if (numericLevel >= 5) scores[primary] = Math.max(scores[primary], 10 + 2 * (bench[2] - prof));
  }
  const mod = (key) => abilityMod(scores[key]);

  let speciesInfo; let kindText; let size; let traitsText = "";
  const speciesName = isCr ? "" : (generatorSpecies[species] ? species : pick(Object.keys(generatorSpecies)));
  const monsterType = isCr ? (generatorMonsterTypes.includes(species) ? species : pick(generatorMonsterTypes)) : "";
  if (isCr) {
    const n = crNumber(cr);
    size = n < 1 ? pick(["Tiny", "Small", "Medium"]) : n < 5 ? pick(["Small", "Medium", "Large"]) : n < 13 ? pick(["Medium", "Large", "Huge"]) : pick(["Huge", "Gargantuan"]);
    speciesInfo = { speed: 30, senses: n >= 1 ? "darkvision 60 ft." : "", lang: "" };
    kindText = `${size} ${monsterType}, ${pick(generatorAlignments)}`;
  } else {
    speciesInfo = generatorSpecies[speciesName];
    size = speciesInfo.size;
    kindText = `${size} Humanoid (${speciesName}), ${pick(generatorAlignments.filter((a) => a !== "unaligned"))}`;
    traitsText = speciesInfo.trait;
  }

  const unarmored = { Barbarian: 10 + mod("dex") + mod("con"), Monk: 10 + mod("dex") + mod("wis") };
  const npcAcByClass = {
    Fighter: 16 + (numericLevel >= 3 ? 2 : 0), Paladin: 16 + 2, Cleric: 14 + Math.min(mod("dex"), 2) + 2,
    Druid: 12 + Math.min(mod("dex"), 2) + 2, Ranger: 13 + Math.min(mod("dex"), 2), Rogue: 12 + mod("dex"),
    Bard: 11 + mod("dex"), Warlock: 11 + mod("dex"), Sorcerer: 10 + mod("dex"), Wizard: 10 + mod("dex")
  };
  const ac = isCr ? bench[1] : (unarmored[chosenClass] ?? npcAcByClass[chosenClass]);
  const armorNote = isCr ? "natural armor" : (chosenClass in unarmored ? "unarmored defense" : "armor");

  let hp; let hpText;
  if (isCr) {
    const target = Math.max(1, Math.round(bench[0] * (0.85 + Math.random() * 0.15)));
    const sides = { Tiny: 4, Small: 6, Medium: 8, Large: 10, Huge: 12, Gargantuan: 20 }[size];
    const perDie = (sides + 1) / 2 + mod("con");
    const dice = Math.max(1, Math.round(target / Math.max(perDie, 1)));
    hp = Math.floor(dice * (sides + 1) / 2 + dice * mod("con"));
    hpText = `${hp} (${dice}d${sides}${mod("con") ? ` ${mod("con") > 0 ? "+" : "-"} ${Math.abs(mod("con") * dice)}` : ""})`;
  } else {
    const avg = cls.die / 2 + 1;
    hp = Math.max(1, cls.die + mod("con") + (numericLevel - 1) * (Math.floor(avg) + mod("con")));
    const conTotal = mod("con") * numericLevel;
    hpText = `${hp} (${numericLevel}d${cls.die}${conTotal ? ` ${conTotal > 0 ? "+" : "-"} ${Math.abs(conTotal)}` : ""})`;
    hp = Math.floor(hp);
  }

  const saves = cls.saves.map((key) => `${key.toUpperCase().slice(0, 1)}${key.slice(1)} ${signed(mod(key) + prof)}`);
  const skillCount = isCr ? Math.min(1 + Math.floor(numericLevel / 6), 3) : Math.min(2 + Math.floor(numericLevel / 5), 5);
  const skillNames = shuffled(cls.skills).slice(0, skillCount);
  const skills = skillNames.map((name) => `${name} ${signed(mod(generatorSkillAbility[name]) + prof)}`);
  const perception = 10 + mod("wis") + (skillNames.includes("Perception") ? prof : 0);
  const senses = [speciesInfo.senses, `passive Perception ${perception}`].filter(Boolean).join(", ");
  const languages = isCr ? (monsterType === "Beast" || monsterType === "Plant" || monsterType === "Ooze" ? "—" : `Common${Math.random() < 0.5 ? ", " + pick(["Draconic", "Giant", "Infernal", "Sylvan", "Undercommon"]) : ""}`)
    : ["Common", speciesInfo.lang, pick(["Elvish", "Dwarvish", "Halfling", "Gnomish", "Orc", "Thieves' Cant", "Draconic", "Sylvan"])].filter(Boolean)
      .filter((lang, index, all) => all.indexOf(lang) === index).join(", ");

  const attackMod = mod(primary);
  const toHit = isCr ? bench[2] : attackMod + prof;
  const attacks = isCr ? (numericLevel >= 5 ? 2 : 1) : (cls.martial && numericLevel >= 5 ? (numericLevel >= 11 ? (numericLevel >= 20 ? 4 : 3) : 2) : 1);
  const perHit = isCr ? Math.max(1, Math.round(bench[3] / attacks)) : null;
  const sides = isCr ? 8 : ({ Barbarian: 12, Fighter: 8, Paladin: 8, Monk: Math.min(4 + 2 * Math.floor((numericLevel + 1) / 6), 12), Ranger: 8, Rogue: 6, Bard: 8, Cleric: 6, Druid: 8, Sorcerer: 4, Warlock: 6, Wizard: 4 }[chosenClass]);
  const damage = isCr ? diceExpression(perHit, 8, attackMod) : { dice: 1, text: `1d${sides}${attackMod ? ` ${attackMod > 0 ? "+" : "-"} ${Math.abs(attackMod)}` : ""}` };
  const avgDamage = Math.max(1, Math.floor(damage.dice * (isCr ? 4.5 : (sides + 1) / 2) + attackMod));
  const reach = chosenClass === "Ranger" ? "range 150/600 ft" : "reach 5 ft";
  const weaponName = isCr ? pick(["Claw", "Bite", "Slam", "Strike", "Rend"]) : cls.weapon[0];
  const damageType = isCr ? pick(["slashing", "piercing", "bludgeoning"]) : cls.weapon[1];
  const actionLines = [];
  if (attacks > 1) actionLines.push(`Multiattack. The creature makes ${attacks} ${weaponName} attacks.`);
  actionLines.push(`${weaponName}. Attack Roll: ${signed(toHit)}, ${reach}. Hit: ${avgDamage} (${damage.text}) ${damageType} damage.`);
  if (chosenClass === "Rogue" && !isCr) {
    const sneak = Math.ceil(numericLevel / 2);
    actionLines.push(`Sneak Attack (1/turn). Deals an extra ${Math.floor(sneak * 3.5)} (${sneak}d6) damage when it hits with advantage or an ally is within 5 ft. of the target.`);
  }
  if (isCr && numericLevel >= 3) {
    const dcDice = Math.max(2, Math.round(bench[3] / 2 / 3.5));
    const element = pick(["fire", "cold", "lightning", "poison", "necrotic"]);
    actionLines.push(`${pick(["Breath", "Blast", "Pulse"])} (Recharge 5–6). Dex Save: DC ${bench[4]}, each creature in a 15-ft. cone. Failure: ${Math.floor(dcDice * 3.5)} (${dcDice}d6) ${element} damage. Success: half damage.`);
  }

  const traitLines = traitsText ? [traitsText] : [];
  if (cls.cast && !isCr) {
    const castMod = mod(cls.cast);
    const dc = 8 + prof + castMod;
    const tiers = cls.half ? Math.ceil(numericLevel / 2) : numericLevel;
    const maxTier = Math.min(5, Math.ceil(tiers / 2));
    const spellLines = generatorSpells.slice(0, (cls.half ? Math.min(maxTier, 4) : maxTier) + 1)
      .filter(([label]) => !(cls.half && label === "Cantrips"))
      .map(([label, list]) => `${label}: ${shuffled(list).slice(0, label === "Cantrips" ? 2 : 2).join(", ")}`);
    if (spellLines.length) traitLines.push(`Spellcasting. Uses ${cls.cast.toUpperCase()} (spell save DC ${dc}, ${signed(castMod + prof)} to hit with spell attacks). ${spellLines.join("; ")}.`);
  }
  if (!isCr && chosenClass === "Barbarian") traitLines.push(`Rage. Bonus Action; advantage on Strength checks and saves, +${numericLevel >= 16 ? 4 : numericLevel >= 9 ? 3 : 2} to Strength-based damage, resistance to bludgeoning, piercing, and slashing damage.`);
  if (!isCr && chosenClass === "Monk") traitLines.push("Martial Arts. Bonus Action unarmed strike after the Attack action.");
  if (!isCr && chosenClass === "Fighter") traitLines.push("Second Wind. Bonus Action to regain 1d10 + level hit points (limited uses).");
  if (isCr) traitLines.push(pick(["Keen Senses. Advantage on Wisdom (Perception) checks.", "Pack Tactics. Advantage on attacks if an ally is within 5 ft. of the target.", "Magic Resistance. Advantage on saves against spells and magical effects.", "Siege Monster. Double damage to objects and structures."]));

  const challenge = isCr ? `${cr} (${generatorXp[cr].toLocaleString("en-US")} XP)` : "";
  const reactions = !isCr && (cls.martial || chosenClass === "Rogue" || chosenClass === "Wizard")
    ? { Rogue: "Uncanny Dodge. Halves the damage from one attack the creature can see.", Wizard: "Shield (spell). +5 AC until the start of its next turn when hit.", Monk: "Deflect Attack. Reduce damage from a weapon attack.", Fighter: "Parry. Add a bonus to AC against one melee attack (no reaction economy beyond one per round).", Barbarian: "Danger Sense. Advantage on Dexterity saves against effects it can see.", Paladin: "Divine Smite. Spend a spell slot to add radiant damage on a hit.", Ranger: "Hunter's Mark. Focus on a single target for bonus damage." }[chosenClass] || ""
    : "";

  const name = `${isCr ? pick(generatorAdjectives) + " " + monsterType : pick(generatorFirstNames) + " " + pick(generatorLastNames)}`;
  const description = isCr ? `${monsterType} of Challenge ${cr}.` : `Level ${numericLevel} ${speciesName} ${chosenClass}.`;

  return {
    name, description,
    stats: {
      kind: kindText, ac: `${ac} (${armorNote})`, hp: hpText, speed: `${speciesInfo.speed} ft.`, cr: challenge || `Level ${numericLevel} (proficiency ${signed(prof)})`,
      saves: saves.join(", "), skills: skills.join(", "), senses, languages,
      ...Object.fromEntries(statAbilities.map((key) => [key, String(scores[key])])),
      traits: traitLines.join("\n"), actions: actionLines.join("\n"), reactions
    }
  };
}

function runStatGenerator(form) {
  const message = form.querySelector("#asset-form-message");
  const isMonster = form.querySelector("#asset-type").value === "Monster";
  const level = parseGeneratorLevel(form.querySelector("#gen-level").value, isMonster);
  if (level === null) {
    message.textContent = isMonster ? "Enter a challenge rating from 0 to 30 (or 1/8, 1/4, 1/2) to randomize." : "Enter a level from 1 to 20 to randomize.";
    form.querySelector("#gen-level").focus();
    return;
  }
  const result = generateStatBlock({ level, isMonster, className: form.querySelector("#gen-class").value, species: form.querySelector("#gen-species").value });
  const nameInput = form.querySelector("#asset-name");
  const textInput = form.querySelector("#asset-text");
  if (!nameInput.value.trim()) nameInput.value = result.name;
  if (!textInput.value.trim()) textInput.value = result.description;
  for (const input of form.querySelectorAll("[data-stat]")) input.value = result.stats[input.dataset.stat] || "";
  message.textContent = "Randomized stat block. Edit any field, then save.";
}

function syncGeneratorLabels(form) {
  const isMonster = form.querySelector("#asset-type").value === "Monster";
  form.querySelector("#gen-level-label").textContent = isMonster ? "CR (required)" : "Level (required)";
  form.querySelector("#gen-species-label").textContent = isMonster ? "Creature type" : "Species";
  form.querySelector("#gen-species").innerHTML = `<option value="">Random</option>${(isMonster ? generatorMonsterTypes : Object.keys(generatorSpecies)).map((name) => `<option>${name}</option>`).join("")}`;
}

function syncStatFields(form) {
  const fields = form.querySelector("#stat-fields");
  fields.hidden = fields.disabled = !statBlockTypes.includes(form.querySelector("#asset-type").value);
  if (!fields.hidden) syncGeneratorLabels(form);
}

function assetCard(asset, linkedAssets = [], order = null, showMapViewer = false) {
  const imageUrl = safeHttpUrl(asset.imageUrl);
  const audioUrl = safeHttpUrl(asset.audioUrl);
  const videoUrl = safeHttpUrl(asset.videoUrl);
  const mediaLinks = [
    audioUrl && `<a href="${escapeHtml(audioUrl)}" target="_blank" rel="noopener noreferrer">Listen</a>`,
    videoUrl && `<a href="${escapeHtml(videoUrl)}" target="_blank" rel="noopener noreferrer">Watch</a>`
  ].filter(Boolean).join("");
  const locations = asset.assignments.filter((assignment) => {
    const campaign = getCampaign(assignment.campaignId);
    return campaign && !campaign.isArchived;
  }).map((assignment) => {
    const campaign = getCampaign(assignment.campaignId);
    const act = Number.isInteger(assignment.actIndex) ? campaign.acts[assignment.actIndex] : null;
    return [campaign.name, act ? `Act ${assignment.actIndex + 1} · ${act.title}` : "", assignment.encounter].filter(Boolean).join(" · ");
  });
  const location = `${asset.group || defaultGroup} · ${locations.length ? locations.join(" | ") : "Unassigned"}`;
  const statusControl = asset.type === "Encounter"
    ? `<label class="asset-status"><span class="visually-hidden">Status for ${escapeHtml(asset.name)}</span><select data-asset-status="${escapeHtml(asset.id)}">${statusOptions.map((option) => `<option${option === asset.status ? " selected" : ""}>${option}</option>`).join("")}</select></label>`
    : "";
  const encounterAssets = asset.type === "Encounter"
    ? `<details class="encounter-assets">
        <summary>${linkedAssets.length} associated ${linkedAssets.length === 1 ? "asset" : "assets"}</summary>
        ${linkedAssets.length
          ? `<ul>${linkedAssets.map((linkedAsset, index) => `<li><span class="encounter-asset-type">${escapeHtml(linkedAsset.type)}</span><button type="button" class="associated-asset-link" data-view-asset="${escapeHtml(linkedAsset.id)}" aria-label="View ${escapeHtml(linkedAsset.name)} in Assets">${escapeHtml(linkedAsset.name)}</button>${order ? orderButtons(linkedAsset, asset.id, index, linkedAssets.length) : ""}${linkedAsset.text ? `<p>${escapeHtml(linkedAsset.text).replace(/\n/g, "<br>")}</p>` : ""}</li>`).join("")}</ul>`
          : `<p class="encounter-assets-empty">Assign assets to this encounter in the Assets tab to see them here.</p>`}
      </details>`
    : "";
  return `<article class="asset-card" data-asset-card="${escapeHtml(asset.id)}">
    <div class="asset-card-top"><span class="asset-type">${escapeHtml(asset.type)}</span>${showMapViewer && asset.type === "Map" ? `<button type="button" class="text-button" data-view-map="${escapeHtml(asset.id)}" aria-label="View ${escapeHtml(asset.name)} in Map Viewer">In Map Viewer</button>` : ""}<div class="asset-card-controls">${order ? orderButtons(asset, order.scope, order.index, order.length) : ""}${statusControl}<div class="asset-actions">${statBlockTypes.includes(asset.type) ? `<button type="button" data-view-card="${escapeHtml(asset.id)}" aria-label="View ${escapeHtml(asset.name)}">View ${escapeHtml(asset.type)}</button>` : ""}<button type="button" data-edit-asset="${escapeHtml(asset.id)}">Edit</button><button type="button" data-delete-asset="${escapeHtml(asset.id)}">Delete</button></div></div></div>
    <h3 tabindex="-1">${escapeHtml(asset.name)}</h3>
    <p class="asset-location">${escapeHtml(location)}</p>
    ${asset.text ? `<p class="asset-description">${escapeHtml(asset.text).replace(/\n/g, "<br>")}</p>` : ""}
    ${imageUrl ? `<a class="asset-image-link" href="${escapeHtml(imageUrl)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(asset.name)}" loading="lazy"></a>` : ""}
    ${mediaLinks ? `<div class="asset-media-links">${mediaLinks}</div>` : ""}
    ${statBlockTypes.includes(asset.type) ? statBlock(asset.stats) : ""}
    ${encounterAssets}
  </article>`;
}

// Encounters follow act order, repeating in each assigned act; other assets come after them.
function campaignPageEntries(assets, campaign) {
  const encounters = assets.filter((asset) => asset.type === "Encounter");
  const entries = [];
  for (let actIndex = 0; actIndex < getActCount(campaign); actIndex += 1) {
    const inAct = encounters.filter((asset) => matchingOrderAssignments(asset, campaign.id, actIndex, null).length);
    orderedAssets(inAct, campaign.id, actIndex, null).forEach((asset) => entries.push({ asset, actIndex }));
  }
  const placed = new Set(entries.map((entry) => entry.asset));
  return [...entries, ...assets.filter((asset) => !placed.has(asset)).map((asset) => ({ asset, actIndex: null }))];
}

function renderAssetCards(container, assets, emptyMessage, contextCampaignId = "", contextActIndex = null, orderScope = "", entryActIndexes = []) {
  if (!assets.length) {
    container.innerHTML = `<p class="asset-empty">${escapeHtml(emptyMessage)}</p>`;
  } else {
    const displayedAssets = orderScope ? orderedAssets(assets, contextCampaignId, contextActIndex, orderScope === "encounters" ? null : "") : assets;
    container.innerHTML = displayedAssets.map((asset, index) => {
      const actIndex = entryActIndexes[index] ?? contextActIndex;
      let linkedAssets = asset.type === "Encounter"
        ? assetRecords.filter((candidate) => candidate.id !== asset.id
          && candidate.type !== "Encounter"
          && candidate.assignments.some((link) => asset.assignments.some((encounterLink) =>
            link.campaignId === encounterLink.campaignId
            && link.actIndex === encounterLink.actIndex
            && (!contextCampaignId || link.campaignId === contextCampaignId)
            && (actIndex === null || link.actIndex === actIndex)
            && !getCampaign(link.campaignId)?.isArchived
            && link.encounter.trim().toLowerCase() === asset.name.trim().toLowerCase())))
        : [];
      if (orderScope || actIndex !== null) linkedAssets = orderedAssets(linkedAssets, contextCampaignId, actIndex, asset.name);
      return assetCard(asset, linkedAssets, orderScope ? { scope: orderScope, index, length: displayedAssets.length } : null, true);
    }).join("");
    bindAssetActions(container, orderScope ? { campaignId: contextCampaignId, actIndex: contextActIndex, assets: displayedAssets, scope: orderScope } : null);
  }
}

function drawCampaignPage() {
  const campaign = getActiveCampaign();
  if (!campaign) {
    panel.innerHTML = `<div class="act-content"><p>No active campaigns. Create or restore one in Campaign Builder.</p></div>`;
    return;
  }
  const groups = groupNamesForCampaign(campaign.id);
  if (!groups.includes(selectedGroup)) selectedGroup = defaultGroup;
  const campaignAssets = assetsForCampaign(campaign.id).filter((asset) => asset.group === selectedGroup);
  panel.setAttribute("aria-labelledby", "tab-campaign");
  panel.innerHTML = `
    <div class="act-content campaign-content">
      <div class="campaign-toolbar">
        <label for="active-campaign">CURRENT CAMPAIGN<select id="active-campaign">${activeCampaigns().map((item) => `<option value="${escapeHtml(item.id)}"${item.id === campaign.id ? " selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select></label>
        <label for="campaign-group">ASSET GROUP<select id="campaign-group">${groups.map((group) => `<option${group === selectedGroup ? " selected" : ""}>${escapeHtml(group)}</option>`).join("")}</select></label>
      </div>
      <section class="campaign-intro">
        <p class="section-kicker">CAMPAIGN OVERVIEW</p>
        <h2>${escapeHtml(campaign.name)}: ${escapeHtml(selectedGroup)}</h2>
        <label class="campaign-summary-label" for="campaign-summary">BRIEF SUMMARY</label>
        <textarea class="campaign-summary-editor" id="campaign-summary" rows="3" aria-describedby="campaign-summary-state"></textarea>
        <span class="campaign-summary-state" id="campaign-summary-state" role="status"></span>
        <span class="act-index">${getActCount(campaign)} ${getActCount(campaign) === 1 ? "ACT" : "ACTS"} · ${campaignAssets.length} ${campaignAssets.length === 1 ? "ASSET" : "ASSETS"}</span>
      </section>
      <section class="campaign-assets" aria-labelledby="campaign-assets-title">
        <div class="asset-library-heading"><div><p class="section-kicker">CAMPAIGN MATERIAL</p><h3 id="campaign-assets-title">${escapeHtml(campaign.name)}: ${escapeHtml(selectedGroup)}</h3></div></div>
        <div id="campaign-asset-list" class="asset-list"></div>
      </section>
      <p class="storage-note">${campaignStorageError || assetStorageError ? "The browser cache could not be updated; check the sync status above." : "This campaign is private to your account and saved in Supabase."}</p>
    </div>`;
  panel.querySelector("#active-campaign").addEventListener("change", (event) => setActiveCampaign(event.target.value));
  panel.querySelector("#campaign-group").addEventListener("change", (event) => {
    selectedGroup = event.target.value;
    drawCampaignPage();
  });
  const summaryEditor = panel.querySelector("#campaign-summary");
  summaryEditor.value = campaign.summary || "";
  panel.querySelector("#campaign-summary-state").textContent = campaignStorageError
    ? "Browser cache unavailable; cloud sync status appears above."
    : "Saved in Supabase";
  summaryEditor.addEventListener("input", () => {
    campaign.summary = summaryEditor.value;
    const saved = persistCampaigns();
    panel.querySelector("#campaign-summary-state").textContent = saved
      ? "Changes queued for Supabase sync"
      : "Browser cache unavailable; cloud sync status appears above.";
  });
  const entries = campaignPageEntries(campaignAssets, campaign);
  renderAssetCards(panel.querySelector("#campaign-asset-list"), entries.map((entry) => entry.asset), "No assets in this group yet. Add assets from the Assets tab.", campaign.id, null, "", entries.map((entry) => entry.actIndex));
}

function drawActPage(actIndex) {
  const campaign = getActiveCampaign();
  const act = campaign.acts[actIndex];
  if (!act || actIndex >= getActCount(campaign)) {
    openPage("campaign");
    return;
  }
  const actAssets = assetsForCampaign(campaign.id).filter((asset) => asset.assignments.some((assignment) => assignment.campaignId === campaign.id && assignment.actIndex === actIndex));
  const encounterAssets = actAssets.filter((asset) => asset.type === "Encounter");
  const actLevelAssets = actAssets.filter((asset) => asset.type !== "Encounter" && asset.assignments.some((assignment) => assignment.campaignId === campaign.id && assignment.actIndex === actIndex && !assignment.encounter.trim()));
  panel.setAttribute("aria-labelledby", `tab-act-${actIndex}`);
  panel.innerHTML = `
    <div class="act-content">
      <div class="act-heading">
        <div><p class="section-kicker">ACT ${String(actIndex + 1).padStart(2, "0")} · ${escapeHtml(campaign.name)}</p><h2>${escapeHtml(act.title)}</h2></div>
        <span class="act-index">${actAssets.length} ${actAssets.length === 1 ? "ASSET" : "ASSETS"}</span>
      </div>
      <div class="act-summary-editor">
        <label for="act-summary">ADVENTURE SUMMARY</label>
        <textarea id="act-summary" rows="4" placeholder="Write the adventure summary for this act." aria-describedby="summary-help summary-save-state"></textarea>
        <div class="summary-meta">
          <p id="summary-help">Edits sync to your Supabase account. Sync progress appears above.</p>
          <span id="summary-save-state" role="status"></span>
        </div>
      </div>
      ${act.thread ? `<aside class="next-step"><strong>A THREAD TO PICK UP</strong><p>${escapeHtml(act.thread)}</p></aside>` : ""}
      <p class="field-help">Use the up and down buttons to arrange each list for this act. Open an encounter to arrange its assets.</p>
      <section class="act-assets" aria-labelledby="act-encounters-title">
        <div class="asset-library-heading"><div><p class="section-kicker">ACT MATERIAL</p><h3 id="act-encounters-title">Encounters</h3></div><span class="asset-count">${encounterAssets.length} ${encounterAssets.length === 1 ? "ENCOUNTER" : "ENCOUNTERS"}</span></div>
        <div id="act-encounter-list" class="asset-list"></div>
      </section>
      <section class="act-assets act-level-assets" aria-labelledby="act-level-assets-title">
        <div class="asset-library-heading"><div><p class="section-kicker">ACT MATERIAL</p><h3 id="act-level-assets-title">Act-level assets</h3></div><span class="asset-count">${actLevelAssets.length} ${actLevelAssets.length === 1 ? "ASSET" : "ASSETS"}</span></div>
        <div id="act-level-asset-list" class="asset-list"></div>
      </section>
    </div>`;
  const summaryEditor = panel.querySelector("#act-summary");
  summaryEditor.value = act.summary || "";
  const summarySaveState = panel.querySelector("#summary-save-state");
  summarySaveState.textContent = campaignStorageError ? "Browser cache unavailable; cloud sync status appears above." : "Saved in Supabase";
  summaryEditor.addEventListener("input", () => {
    act.summary = summaryEditor.value;
    const saved = persistCampaigns();
    summarySaveState.textContent = saved ? "Changes queued for Supabase sync" : "Browser cache unavailable; cloud sync status appears above.";
  });
  renderAssetCards(panel.querySelector("#act-encounter-list"), encounterAssets, "No encounters are assigned to this act yet.", campaign.id, actIndex, "encounters");
  renderAssetCards(panel.querySelector("#act-level-asset-list"), actLevelAssets, "No act-level assets yet. Add an asset, choose this campaign and act, and leave Related encounter empty.", campaign.id, actIndex, "act-level");
}

function drawCampaignBuilder() {
  panel.setAttribute("aria-labelledby", "tab-builder");
  panel.innerHTML = `
    <div class="act-content builder-content">
      <div class="act-heading"><div><p class="section-kicker">PROJECT SETUP</p><h2>Campaign Builder</h2><p>Create a campaign or edit an existing one. Choose its act count and the brief summary shown on its Campaign tab.</p></div></div>
      <form class="campaign-form" id="campaign-form">
        <div class="asset-form-heading"><div><p class="section-kicker">NEW CAMPAIGN</p><h3 id="campaign-form-title">Campaign details</h3></div><button class="text-button" id="cancel-campaign-edit" type="button" hidden>Cancel edit</button></div>
        <div class="campaign-fields">
          <label for="new-campaign-name">Campaign name<input id="new-campaign-name" required maxlength="120" placeholder="e.g. Trial of the Frost Maiden"></label>
          <label for="new-campaign-act-count">Number of acts<input id="new-campaign-act-count" type="number" min="1" max="20" value="3" required></label>
          <label class="asset-field-wide" for="new-campaign-summary">Brief summary<textarea id="new-campaign-summary" rows="4" required placeholder="What is this campaign about?"></textarea></label>
        </div>
        <fieldset class="act-title-fields asset-field-wide">
          <legend>Act names</legend>
          <div class="act-title-grid" id="act-title-fields"></div>
        </fieldset>
        <p class="field-help">Reducing the act count hides later acts but keeps their summaries and assets. Increase the count later to restore them.</p>
        <div class="asset-form-footer"><button class="primary-button" id="save-campaign" type="submit">Create campaign</button><span id="campaign-form-message" role="status">${campaignStorageError ? "Browser cache unavailable; sync status appears above." : "Campaign changes sync to Supabase automatically."}</span></div>
      </form>
      <section class="campaign-list" aria-labelledby="campaign-list-title">
        <div class="asset-library-heading"><div><p class="section-kicker">YOUR PROJECTS</p><h3 id="campaign-list-title">Campaigns</h3></div><span class="asset-count" id="active-campaign-count">${activeCampaigns().length} ACTIVE</span></div>
        <div id="campaign-list" class="campaign-list-items"></div>
        <details class="archived-campaigns"><summary>Removed campaigns</summary><div id="archived-campaign-list" class="campaign-list-items"></div></details>
      </section>
    </div>`;
  const list = panel.querySelector("#campaign-list");
  renderCampaignActTitleFields(false);
  panel.querySelector("#new-campaign-act-count").addEventListener("input", renderCampaignActTitleFields);
  panel.querySelector("#new-campaign-act-count").addEventListener("change", renderCampaignActTitleFields);
  drawCampaignBuilderList();
  list.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit-campaign]");
    const openButton = event.target.closest("[data-open-campaign]");
    const removeButton = event.target.closest("[data-remove-campaign]");
    if (editButton) beginCampaignEdit(editButton.dataset.editCampaign);
    else if (openButton) setActiveCampaign(openButton.dataset.openCampaign);
    else if (removeButton) archiveCampaign(removeButton.dataset.removeCampaign);
  });
  panel.querySelector("#archived-campaign-list").addEventListener("click", (event) => {
    const restoreButton = event.target.closest("[data-restore-campaign]");
    const deleteButton = event.target.closest("[data-delete-campaign-permanently]");
    if (restoreButton) restoreCampaign(restoreButton.dataset.restoreCampaign);
    else if (deleteButton) void deleteCampaignPermanently(deleteButton.dataset.deleteCampaignPermanently);
  });
  panel.querySelector("#cancel-campaign-edit").addEventListener("click", () => resetCampaignForm("Edit cancelled."));
  panel.querySelector("#campaign-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = panel.querySelector("#new-campaign-name");
    nameInput.setCustomValidity("");
    const name = nameInput.value.trim();
    if (campaigns.some((campaign) => campaign.id !== editingCampaignId && campaign.name.toLowerCase() === name.toLowerCase())) {
      nameInput.setCustomValidity("A campaign with this name already exists.");
      nameInput.reportValidity();
      return;
    }
    const actCount = Number(panel.querySelector("#new-campaign-act-count").value);
    const summary = panel.querySelector("#new-campaign-summary").value.trim();
    let campaign;
    if (editingCampaignId) {
      campaign = getCampaign(editingCampaignId);
      if (!campaign) return;
      while (campaign.acts.length < actCount) {
        const index = campaign.acts.length;
        campaign.acts.push({ id: createId(), title: `Act ${index + 1}`, summary: "", thread: "" });
      }
      campaign.name = name;
      campaign.summary = summary;
      campaign.actCount = actCount;
      for (let index = 0; index < actCount; index += 1) {
        const titleInput = panel.querySelector(`[data-act-title="${index}"]`);
        if (titleInput) campaign.acts[index].title = titleInput.value.trim();
      }
    } else {
      campaign = {
        id: createId(),
        name,
        summary,
        actCount,
        acts: Array.from({ length: actCount }, (_, index) => ({
          id: createId(),
          title: panel.querySelector(`[data-act-title="${index}"]`).value.trim(),
          summary: "",
          thread: ""
        }))
      };
      const hadActiveCampaign = Boolean(getActiveCampaign());
      campaigns.push(campaign);
      if (!hadActiveCampaign) activeCampaignId = campaign.id;
    }
    const saved = persistCampaigns();
    resetCampaignForm(saved
      ? editingCampaignId ? "Campaign updated; cloud sync is queued." : "Campaign created; cloud sync is queued."
      : editingCampaignId ? "Campaign updated, but the browser cache couldn't be saved."
        : "Campaign created, but the browser cache couldn't be saved.");
    if (activeCampaignId === campaign.id) {
      drawTabs();
      updateOverview();
    }
    drawCampaignBuilderList();
  });
}

function drawCampaignBuilderList() {
  const list = panel.querySelector("#campaign-list");
  if (!list) return;
  panel.querySelector("#active-campaign-count").textContent = `${activeCampaigns().length} ACTIVE`;
  list.innerHTML = activeCampaigns().map((campaign) => `<article class="campaign-list-card">
    <div><h4>${escapeHtml(campaign.name)}</h4><p>${getActCount(campaign)} ${getActCount(campaign) === 1 ? "act" : "acts"} · ${escapeHtml(campaign.summary)}</p></div>
    <div class="campaign-list-actions"><button class="text-button" type="button" data-edit-campaign="${escapeHtml(campaign.id)}">Edit</button><button class="text-button" type="button" data-open-campaign="${escapeHtml(campaign.id)}">${campaign.id === activeCampaignId ? "Current campaign" : "Open campaign"}</button><button class="text-button" type="button" data-remove-campaign="${escapeHtml(campaign.id)}">Delete</button></div>
  </article>`).join("") || `<p>No active campaigns.</p>`;
  const archived = campaigns.filter((campaign) => campaign.isArchived);
  panel.querySelector("#archived-campaign-list").innerHTML = archived.map((campaign) => `<article class="campaign-list-card"><div><h4>${escapeHtml(campaign.name)}</h4></div><div class="campaign-list-actions"><button class="text-button" type="button" data-delete-campaign-permanently="${escapeHtml(campaign.id)}"${deletingCampaignIds.has(campaign.id) ? " disabled" : ""}>Delete permanently</button><button class="text-button" type="button" data-restore-campaign="${escapeHtml(campaign.id)}"${deletingCampaignIds.has(campaign.id) ? " disabled" : ""}>Restore</button></div></article>`).join("") || `<p>No removed campaigns.</p>`;
}

function archiveCampaign(id) {
  const campaign = getCampaign(id);
  if (!campaign || campaign.isArchived) return;
  if (!window.confirm(`Remove "${campaign.name}"? Its acts and assets will be kept and can be restored in Campaign Builder.`)) return;
  campaign.isArchived = true;
  if (editingCampaignId === id) resetCampaignForm("Campaign removed; its acts and assets are preserved.");
  if (activeCampaignId === id) activeCampaignId = activeCampaigns()[0]?.id || "";
  persistCampaigns();
  drawTabs();
  updateOverview();
  drawCampaignBuilderList();
}

function restoreCampaign(id) {
  const campaign = getCampaign(id);
  if (!campaign || !campaign.isArchived || deletingCampaignIds.has(id)) return;
  const hadActiveCampaign = Boolean(getActiveCampaign());
  campaign.isArchived = false;
  if (!hadActiveCampaign) activeCampaignId = campaign.id;
  persistCampaigns();
  drawTabs();
  updateOverview();
  drawCampaignBuilderList();
}

async function deleteCampaignPermanently(id) {
  const campaign = getCampaign(id);
  if (!campaign || !campaign.isArchived || deletingCampaignIds.has(id)) return;
  if (!window.confirm(`Permanently delete "${campaign.name}"? This cannot be undone. Its acts, summaries, and asset associations will be deleted. Assets, including encounters, will remain in your library.`)) return;

  deletingCampaignIds.add(id);
  drawCampaignBuilderList();
  clearTimeout(cloudSaveTimer);
  cloudSaveQueue = cloudSaveQueue.then(async () => {
    if (!await syncCloudChanges()) return;
    try {
      // Mark an initialized account so deleting its last campaign does not trigger a new import.
      const { error: settingsError } = await supabaseClient.from("account_settings").upsert(
        { id: currentUser.id, about_text: aboutText }, { onConflict: "id", ignoreDuplicates: true }
      );
      if (settingsError) throw settingsError;
      const { data, error } = await supabaseClient.from("campaigns")
        .delete().eq("id", id).eq("is_archived", true).select("id");
      if (error) throw error;
      if (data.length !== 1) throw new Error("The campaign may have been restored or removed elsewhere. Reload and try again.");

      const campaignIndex = campaigns.findIndex((item) => item.id === id);
      if (campaignIndex >= 0) campaigns.splice(campaignIndex, 1);
      syncedRecords.campaigns.delete(id);
      campaign.acts.forEach((act) => syncedRecords.acts.delete(act.id));
      assetRecords.forEach((asset) => {
        asset.assignments = asset.assignments.filter((assignment) => {
          if (assignment.campaignId !== id) return true;
          syncedRecords.assignments.delete(assignment.id);
          return false;
        });
      });
      if (cacheCloudData()) setSyncStatus("Campaign permanently deleted", "success");
      else setSyncStatus("Campaign deleted, but the browser cache could not be updated", "error");
    } catch (error) {
      console.error("Could not permanently delete campaign:", error);
      setSyncStatus(`Permanent deletion failed: ${error.message || "Please retry."}`, "error");
    }
  }).finally(() => {
    deletingCampaignIds.delete(id);
    drawCampaignBuilderList();
  });
  await cloudSaveQueue;
}

function beginCampaignEdit(id) {
  const campaign = getCampaign(id);
  if (!campaign) return;
  editingCampaignId = id;
  campaignActTitleDrafts.clear();
  panel.querySelector("#new-campaign-name").value = campaign.name;
  panel.querySelector("#new-campaign-act-count").value = getActCount(campaign);
  panel.querySelector("#new-campaign-summary").value = campaign.summary;
  renderCampaignActTitleFields(false);
  panel.querySelector("#campaign-form-title").textContent = "Edit campaign";
  panel.querySelector("#save-campaign").textContent = "Save changes";
  panel.querySelector("#cancel-campaign-edit").hidden = false;
  panel.querySelector("#campaign-form-message").textContent = `Editing ${campaign.name}.`;
  panel.querySelector("#new-campaign-name").focus();
}

function resetCampaignForm(message) {
  const form = panel.querySelector("#campaign-form");
  if (!form) return;
  form.reset();
  panel.querySelector("#new-campaign-act-count").value = "3";
  panel.querySelector("#campaign-form-title").textContent = "Campaign details";
  panel.querySelector("#save-campaign").textContent = "Create campaign";
  panel.querySelector("#cancel-campaign-edit").hidden = true;
  editingCampaignId = null;
  campaignActTitleDrafts.clear();
  renderCampaignActTitleFields(false);
  if (message) panel.querySelector("#campaign-form-message").textContent = message;
}

function renderCampaignActTitleFields(captureCurrent = true) {
  const container = panel.querySelector("#act-title-fields");
  const countInput = panel.querySelector("#new-campaign-act-count");
  if (!container || !countInput) return;
  if (captureCurrent) {
    container.querySelectorAll("[data-act-title]").forEach((input) => {
      campaignActTitleDrafts.set(Number(input.dataset.actTitle), input.value);
    });
  }
  const count = Number(countInput.value);
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    container.innerHTML = "";
    return;
  }
  const campaign = editingCampaignId ? getCampaign(editingCampaignId) : null;
  container.innerHTML = Array.from({ length: count }, (_, index) => {
    const savedTitle = campaign?.acts[index]?.title;
    const title = campaignActTitleDrafts.get(index) ?? savedTitle ?? `Act ${index + 1}`;
    return `<label for="act-title-${index}">Act ${index + 1}<input id="act-title-${index}" data-act-title="${index}" maxlength="120" required value="${escapeHtml(title)}"></label>`;
  }).join("");
}

function setActiveCampaign(id) {
  if (!activeCampaigns().some((campaign) => campaign.id === id)) return;
  activeCampaignId = id;
  selectedGroup = defaultGroup;
  currentTabKey = "campaign";
  try {
    localStorage.setItem(activeCampaignStorageKey, id);
  } catch {
    campaignStorageError = true;
  }
  drawTabs();
  drawCampaignPage();
  updateOverview();
}

function updateAssetActOptions(select, campaignId, selectedAct = "") {
  const campaign = getCampaign(campaignId);
  select.innerHTML = `<option value="">Campaign-wide / no act</option>${(campaign?.acts || []).map((act, index) => `<option value="${index}">Act ${index + 1} · ${escapeHtml(act.title)}${index >= getActCount(campaign) ? " (Archived)" : ""}</option>`).join("")}`;
  select.value = String(selectedAct);
}

function updateEncounterSuggestions(campaignId, select, selectedAct = "", selectedEncounter = "") {
  const encounters = assetRecords.filter((asset) => asset.type === "Encounter"
    && asset.assignments.some((assignment) => assignment.campaignId === campaignId
      && (selectedAct === "" || assignment.actIndex === Number(selectedAct))));
  const options = [`<option value="">No related encounter</option>`, ...encounters.map((asset) => `<option value="${escapeHtml(asset.name)}">${escapeHtml(asset.name)}</option>`)];
  if (selectedEncounter && !encounters.some((asset) => asset.name === selectedEncounter)) {
    options.push(`<option value="${escapeHtml(selectedEncounter)}">Existing link (outside this act): ${escapeHtml(selectedEncounter)}</option>`);
  }
  select.innerHTML = options.join("");
  select.value = selectedEncounter;
}

function drawAssetLibrary() {
  editingAssetId = null;
  const availableAssets = visibleAssets();
  panel.setAttribute("aria-labelledby", "tab-assets");
  panel.innerHTML = `
    <div class="act-content assets-content">
      <div class="act-heading">
        <div><p class="section-kicker">CAMPAIGN LIBRARY</p><h2>Assets</h2><p>Add story material, then filter it by campaign, group, act, encounter, or type.</p></div>
        <span class="act-index">${availableAssets.length} ${availableAssets.length === 1 ? "ASSET" : "ASSETS"}</span>
      </div>
      <form class="asset-form" id="asset-form">
        <div class="asset-form-heading"><div><p class="section-kicker">ADD TO THE LIBRARY</p><h3 id="asset-form-title">New asset</h3></div><button class="text-button" id="cancel-asset-edit" type="button" hidden>Cancel edit</button></div>
        <div class="asset-fields">
          <label for="asset-name">Name<input id="asset-name" name="name" required maxlength="120" placeholder="e.g. Stormrider's Grace"></label>
          <label for="asset-type">Type<select id="asset-type" name="type" required><option value="">Choose a type</option>${assetTypes.map((type) => `<option>${type}</option>`).join("")}</select></label>
          <label for="asset-group">Group<input id="asset-group" name="group" required maxlength="80" value="${defaultGroup}" list="asset-group-options"><datalist id="asset-group-options"></datalist></label>
          <div class="asset-field-wide"><strong>Campaign associations</strong><p>Use + to add another campaign, act, or encounter. Remove all rows to leave this asset unassigned.</p><div id="asset-assignments"></div><button type="button" id="add-assignment">+ Add association</button></div>
          <label class="asset-field-wide" for="asset-text">Description / notes<textarea id="asset-text" name="text" rows="4" placeholder="Add the details you want to keep with this asset."></textarea></label>
          <label for="asset-audio">Audio link<input id="asset-audio" name="audioUrl" type="url" placeholder="https://..."></label>
          <label for="asset-video">Video link<input id="asset-video" name="videoUrl" type="url" placeholder="https://..."></label>
          <label class="asset-field-wide" for="asset-image">Image URL<input id="asset-image" name="imageUrl" type="url" placeholder="https://..."></label>
          ${statFieldsMarkup()}
        </div>
        <div class="asset-form-footer"><button class="primary-button" id="save-asset" type="submit">Save asset</button><span id="asset-form-message" role="status">${assetStorageError ? "Browser cache unavailable; sync status appears above." : "Assets sync to Supabase automatically."}</span></div>
      </form>

      <section class="asset-library" aria-labelledby="asset-library-title">
        <div class="asset-library-heading"><div><p class="section-kicker">BROWSE</p><h3 id="asset-library-title">All assets</h3></div><span id="asset-count" class="asset-count"></span></div>
        <div class="asset-filters">
          <label class="asset-search" for="asset-search">Search<input id="asset-search" type="search" placeholder="Name, notes, or links"></label>
          <label for="filter-type">Type<select id="filter-type"><option value="">All types</option>${assetTypes.map((type) => `<option>${type}</option>`).join("")}</select></label>
          <label for="filter-campaign">Campaign<select id="filter-campaign"><option value="">All campaigns</option></select></label>
          <label for="filter-group">Group<select id="filter-group"><option value="">All groups</option></select></label>
          <label for="filter-act">Act<select id="filter-act"><option value="">All acts</option></select></label>
          <label for="filter-encounter">Encounter<select id="filter-encounter"><option value="">All encounters</option></select></label>
        </div>
        <div id="asset-list" class="asset-list" aria-live="polite"></div>
      </section>
      <p class="storage-note">${assetStorageError ? "The browser cache could not be updated; check the sync status above." : "Assets are private to your account and saved in Supabase."}</p>
    </div>`;

  const form = panel.querySelector("#asset-form");
  const assetList = panel.querySelector("#asset-list");
  const formMessage = panel.querySelector("#asset-form-message");
  const cancelEdit = panel.querySelector("#cancel-asset-edit");
  const assignmentList = form.querySelector("#asset-assignments");
  const typeFilter = panel.querySelector("#filter-type");
  const campaignFilter = panel.querySelector("#filter-campaign");
  const groupFilter = panel.querySelector("#filter-group");
  const actFilter = panel.querySelector("#filter-act");
  const encounterFilter = panel.querySelector("#filter-encounter");
  const search = panel.querySelector("#asset-search");
  const groupSuggestions = panel.querySelector("#asset-group-options");
  groupSuggestions.innerHTML = [...new Set(assetRecords.map((asset) => asset.group).filter(Boolean))].sort().map((group) => `<option value="${escapeHtml(group)}">`).join("");

  function addAssignment(assignment = {}) {
    const row = document.createElement("div");
    row.className = "asset-assignment-row";
    row.dataset.id = assignment.id || createId();
    row.innerHTML = `<label>Campaign<select class="assignment-campaign" required>${activeCampaigns().map((campaign) => `<option value="${escapeHtml(campaign.id)}">${escapeHtml(campaign.name)}</option>`).join("")}</select></label>
      <label>Act<select class="assignment-act"></select></label>
      <label>Related encounter<select class="assignment-encounter"></select></label>
      <button type="button" class="remove-assignment">Remove</button>`;
    assignmentList.appendChild(row);
    const campaign = row.querySelector(".assignment-campaign");
    const act = row.querySelector(".assignment-act");
    const encounter = row.querySelector(".assignment-encounter");
    campaign.value = assignment.campaignId || activeCampaignId;
    updateAssetActOptions(act, campaign.value, Number.isInteger(assignment.actIndex) ? assignment.actIndex : "");
    updateEncounterSuggestions(campaign.value, encounter, act.value, assignment.encounter || "");
    campaign.addEventListener("change", () => {
      updateAssetActOptions(act, campaign.value);
      updateEncounterSuggestions(campaign.value, encounter, act.value);
    });
    act.addEventListener("change", () => updateEncounterSuggestions(campaign.value, encounter, act.value));
    row.querySelector(".remove-assignment").addEventListener("click", () => row.remove());
  }
  form.querySelector("#add-assignment").addEventListener("click", () => {
    if (activeCampaigns().length) addAssignment();
    else formMessage.textContent = "Create or restore a campaign before adding an association.";
  });
  form.addEventListener("edit-assignments", (event) => {
    assignmentList.replaceChildren();
    event.detail.filter((assignment) => activeCampaigns().some((campaign) => campaign.id === assignment.campaignId)).forEach(addAssignment);
  });
  if (activeCampaigns().length) addAssignment();

  function renderAssetList() {
    const availableAssets = visibleAssets();
    panel.querySelector(".act-index").textContent = `${availableAssets.length} ${availableAssets.length === 1 ? "ASSET" : "ASSETS"}`;
    const currentCampaign = campaignFilter.value;
    campaignFilter.innerHTML = `<option value="">All campaigns</option>${activeCampaigns().map((campaign) => `<option value="${escapeHtml(campaign.id)}">${escapeHtml(campaign.name)}</option>`).join("")}`;
    campaignFilter.value = activeCampaigns().some((campaign) => campaign.id === currentCampaign) ? currentCampaign : "";

    const currentGroup = groupFilter.value;
    const groups = [...new Set(availableAssets.map((asset) => asset.group).filter(Boolean))].sort();
    groupFilter.innerHTML = `<option value="">All groups</option>${groups.map((group) => `<option value="${escapeHtml(group)}">${escapeHtml(group)}</option>`).join("")}`;
    groupFilter.value = groups.includes(currentGroup) ? currentGroup : "";

    const currentAct = actFilter.value;
    const actChoices = activeCampaigns().flatMap((campaign) => campaign.acts.map((act, index) => ({
      value: `${campaign.id}|${index}`,
      label: `${campaign.name} · Act ${index + 1}: ${act.title}${index >= getActCount(campaign) ? " (Archived)" : ""}`
    })));
    actFilter.innerHTML = `<option value="">All acts</option>${actChoices.map((choice) => `<option value="${escapeHtml(choice.value)}">${escapeHtml(choice.label)}</option>`).join("")}`;
    actFilter.value = actChoices.some((choice) => choice.value === currentAct) ? currentAct : "";

    const currentEncounter = encounterFilter.value;
    const encounters = [...new Set(availableAssets.flatMap((asset) => asset.assignments.filter((assignment) => activeCampaigns().some((campaign) => campaign.id === assignment.campaignId)).map((assignment) => assignment.encounter)).filter(Boolean))].sort();
    encounterFilter.innerHTML = `<option value="">All encounters</option>${encounters.map((encounter) => `<option value="${escapeHtml(encounter)}">${escapeHtml(encounter)}</option>`).join("")}`;
    encounterFilter.value = encounters.includes(currentEncounter) ? currentEncounter : "";

    const query = search.value.trim().toLowerCase();
    const matchingAssets = availableAssets.filter((asset) => {
      const links = asset.assignments.filter((assignment) => activeCampaigns().some((campaign) => campaign.id === assignment.campaignId));
      const locations = links.map((assignment) => {
        const campaign = getCampaign(assignment.campaignId);
        return [campaign.name, campaign.acts[assignment.actIndex]?.title, assignment.encounter].join(" ");
      });
      const searchable = [asset.name, ...locations, asset.group, asset.text, asset.audioUrl, asset.videoUrl, asset.imageUrl].join(" ").toLowerCase();
      return (!typeFilter.value || asset.type === typeFilter.value)
        && (!groupFilter.value || asset.group === groupFilter.value)
        && ((!campaignFilter.value && !actFilter.value && !encounterFilter.value) || links.some((assignment) =>
          (!campaignFilter.value || assignment.campaignId === campaignFilter.value)
          && (!actFilter.value || `${assignment.campaignId}|${assignment.actIndex}` === actFilter.value)
          && (!encounterFilter.value || assignment.encounter === encounterFilter.value)))
        && (!query || searchable.includes(query));
    });
    panel.querySelector("#asset-count").textContent = `${matchingAssets.length} of ${availableAssets.length} shown`;
    renderAssetCards(assetList, matchingAssets, availableAssets.length ? "No assets match these filters." : "No assets yet. Add one above to start building your campaign library.");
  }

  function resetAssetForm(message) {
    form.reset();
    form.querySelector("#asset-group").value = defaultGroup;
    form.querySelector("#asset-type").value = "";
    syncStatFields(form);
    assignmentList.replaceChildren();
    if (activeCampaigns().length) addAssignment();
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
    const existing = assetRecords.find((asset) => asset.id === editingAssetId);
    const archivedAssignments = (existing?.assignments || []).filter((assignment) => !activeCampaigns().some((campaign) => campaign.id === assignment.campaignId));
    const assignments = [...archivedAssignments, ...Array.from(assignmentList.children, (row) => {
      const assignment = {
        id: row.dataset.id,
        campaignId: row.querySelector(".assignment-campaign").value,
        actIndex: row.querySelector(".assignment-act").value === "" ? null : Number(row.querySelector(".assignment-act").value),
        encounter: row.querySelector(".assignment-encounter").value
      };
      const previous = existing?.assignments.find((item) => item.id === assignment.id);
      if (previous && previous.campaignId === assignment.campaignId && previous.actIndex === assignment.actIndex && previous.encounter === assignment.encounter) {
        assignment.sortOrder = previous.sortOrder;
      }
      return assignment;
    })];
    const keys = assignments.map((assignment) => JSON.stringify([assignment.campaignId, assignment.actIndex, assignment.encounter]));
    if (new Set(keys).size !== keys.length) {
      formMessage.textContent = "Remove duplicate associations before saving.";
      return;
    }
    const newName = form.querySelector("#asset-name").value.trim();
    if (existing?.type === "Encounter" && existing.name !== newName) {
      const matchesOldLocation = (link) => existing.assignments.some((old) =>
        link.campaignId === old.campaignId && link.actIndex === old.actIndex);
      const linkedAssignments = assetRecords.filter((candidate) => candidate.id !== existing.id && candidate.type !== "Encounter")
        .flatMap((candidate) => candidate.assignments)
        .filter((link) => matchesOldLocation(link) && link.encounter.trim().toLowerCase() === existing.name.trim().toLowerCase());
      const ambiguous = assetRecords.some((candidate) => candidate.id !== existing.id && candidate.type === "Encounter"
        && candidate.name.trim().toLowerCase() === existing.name.trim().toLowerCase()
        && candidate.assignments.some((link) => linkedAssignments.some((linked) =>
          link.campaignId === linked.campaignId && link.actIndex === linked.actIndex)));
      if (ambiguous) {
        formMessage.textContent = "This encounter shares a name and location with another encounter. Resolve the duplicate before renaming it.";
        return;
      }
      linkedAssignments.forEach((link) => { link.encounter = newName; });
    }
    const asset = {
      id: editingAssetId || createId(),
      seedKey: existing?.seedKey,
      name: newName,
      type: form.querySelector("#asset-type").value,
      assignments,
      group: form.querySelector("#asset-group").value.trim(),
      text: form.querySelector("#asset-text").value.trim(),
      status: existing?.status || "Needs outline",
      audioUrl: linkValues["asset-audio"],
      videoUrl: linkValues["asset-video"],
      imageUrl: linkValues["asset-image"],
      stats: existing?.stats || {}
    };
    if (statBlockTypes.includes(asset.type)) {
      asset.stats = Object.fromEntries(Array.from(form.querySelectorAll("[data-stat]"), (input) => [input.dataset.stat, input.value.trim()])
        .filter(([, value]) => value));
    }
    const existingIndex = assetRecords.findIndex((record) => record.id === editingAssetId);
    if (existingIndex >= 0) assetRecords[existingIndex] = asset;
    else assetRecords.push(asset);

    const saved = persistAssets();
    resetAssetForm(saved ? "Asset saved; cloud sync is queued." : "Asset added, but the browser cache couldn't be saved.");
    renderAssetList();
  });

  form.querySelector("#asset-type").addEventListener("change", () => syncStatFields(form));
  form.querySelector("#gen-roll").addEventListener("click", () => runStatGenerator(form));
  form.querySelector("#gen-level").addEventListener("keydown", (event) => {
    if (event.key === "Enter") { event.preventDefault(); runStatGenerator(form); }
  });
  cancelEdit.addEventListener("click", () => resetAssetForm("Edit cancelled."));
  for (const filter of [typeFilter, campaignFilter, groupFilter, actFilter, encounterFilter]) filter.addEventListener("change", renderAssetList);
  search.addEventListener("input", renderAssetList);
  renderAssetList();
}

function viewAsset(id) {
  if (!assetRecords.some((asset) => asset.id === id)) {
    setSyncStatus("Couldn't find that asset in the library. Reload and try again.", "error");
    return;
  }
  if (currentTabKey !== "assets") openPage("assets");
  let card = [...panel.querySelectorAll("#asset-list > [data-asset-card]")].find((item) => item.dataset.assetCard === id);
  if (!card) {
    panel.querySelectorAll(".asset-filters select, .asset-filters input").forEach((input) => { input.value = ""; });
    panel.querySelector("#filter-type").dispatchEvent(new Event("change"));
    card = [...panel.querySelectorAll("#asset-list > [data-asset-card]")].find((item) => item.dataset.assetCard === id);
  }
  if (!card) {
    setSyncStatus("Couldn't find that asset in the library. Reload and try again.", "error");
    return;
  }
  card.querySelector("h3").focus({ preventScroll: true });
  card.scrollIntoView({ block: "start" });
}

function beginAssetEdit(id) {
  const asset = assetRecords.find((record) => record.id === id);
  if (!asset) return;
  currentTabKey = "assets";
  drawTabs();
  drawAssetLibrary();
  const form = panel.querySelector("#asset-form");
  editingAssetId = asset.id;
  form.querySelector("#asset-name").value = asset.name || "";
  form.querySelector("#asset-type").value = asset.type || "";
  form.dispatchEvent(new CustomEvent("edit-assignments", { detail: asset.assignments }));
  form.querySelector("#asset-group").value = asset.group || defaultGroup;
  form.querySelector("#asset-text").value = asset.text || "";
  form.querySelector("#asset-audio").value = asset.audioUrl || "";
  form.querySelector("#asset-video").value = asset.videoUrl || "";
  form.querySelector("#asset-image").value = asset.imageUrl || "";
  form.querySelectorAll("[data-stat]").forEach((input) => { input.value = asset.stats?.[input.dataset.stat] || ""; });
  syncStatFields(form);
  panel.querySelector("#asset-form-title").textContent = "Edit asset";
  panel.querySelector("#save-asset").textContent = "Save changes";
  panel.querySelector("#cancel-asset-edit").hidden = false;
  panel.querySelector("#asset-form-message").textContent = "Update this asset and save your changes.";
  form.scrollIntoView({ behavior: "smooth", block: "start" });
  form.querySelector("#asset-name").focus();
}

function statCardMarkup(asset) {
  const stats = asset.stats || {};
  const imageUrl = safeHttpUrl(asset.imageUrl);
  const text = (value) => escapeHtml(value).replace(/\n/g, "<br>");
  const abilities = statAbilities.filter((key) => stats[key]).map((key) => {
    const modifier = Math.floor((Number(stats[key]) - 10) / 2);
    return `<div><dt>${key.toUpperCase()}</dt><dd><strong>${escapeHtml(String(stats[key]))}</strong> <span>(${modifier >= 0 ? "+" : ""}${modifier})</span></dd></div>`;
  }).join("");
  const lines = statLineFields.filter(([key]) => stats[key])
    .map(([key, label]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(stats[key])}</dd></div>`).join("");
  const blocks = statBlockFields.filter(([key]) => stats[key])
    .map(([key, label]) => `<section><h4>${label}</h4><p>${text(stats[key])}</p></section>`).join("");
  const background = stats.background
    ? `<details class="stat-card-combat stat-card-background"><summary>Background</summary><p>${text(stats.background)}</p></details>`
    : "";
  const combat = abilities || lines || blocks
    ? `<details class="stat-card-combat"><summary>Combat stats</summary>
        ${stats.kind ? `<p class="stat-card-kind">${escapeHtml(stats.kind)}</p>` : ""}
        ${abilities ? `<dl class="stat-card-abilities">${abilities}</dl>` : ""}
        ${lines ? `<dl class="stat-card-lines">${lines}</dl>` : ""}
        ${blocks}
      </details>`
    : "";
  return `<form method="dialog" class="stat-card-close"><button class="text-button" aria-label="Close">Close ✕</button></form>
    ${imageUrl ? `<img class="stat-card-image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(asset.name)}">` : ""}
    <div class="stat-card-body">
      <span class="asset-type">${escapeHtml(asset.type)}</span>
      <h3>${escapeHtml(asset.name)}</h3>
      ${asset.text ? `<p class="stat-card-notes">${text(asset.text)}</p>` : ""}
      ${background}
      ${combat}
    </div>`;
}

function openStatCard(id, opener) {
  const asset = assetRecords.find((record) => record.id === id);
  if (!asset) {
    setSyncStatus("Couldn't find that asset in the library. Reload and try again.", "error");
    return;
  }
  document.querySelector("#stat-card-dialog")?.remove();
  const dialog = document.createElement("dialog");
  dialog.id = "stat-card-dialog";
  dialog.className = "stat-card";
  dialog.setAttribute("aria-label", asset.name);
  dialog.innerHTML = statCardMarkup(asset);
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { dialog.remove(); opener?.focus(); });
  document.body.append(dialog);
  dialog.showModal();
}

function bindAssetActions(container, orderContext = null) {
  container.addEventListener("click", (event) => {
    const cardButton = event.target.closest("[data-view-card]");
    if (cardButton) {
      openStatCard(cardButton.dataset.viewCard, cardButton);
      return;
    }
    const mapButton = event.target.closest("[data-view-map]");
    if (mapButton) {
      selectedMapId = mapButton.dataset.viewMap;
      mapEncounterFilter = "";
      openPage("maps");
      panel.querySelector("#map-title")?.focus();
      return;
    }
    const viewButton = event.target.closest("[data-view-asset]");
    if (viewButton) {
      event.stopImmediatePropagation();
      viewAsset(viewButton.dataset.viewAsset);
      return;
    }
    const orderButton = event.target.closest("[data-order-asset]");
    if (orderButton && orderContext) {
      const { campaignId, actIndex, scope, assets } = orderContext;
      const requestedScope = orderButton.dataset.orderScope;
      const encounter = requestedScope === scope ? (scope === "encounters" ? null : "") : assetRecords.find((asset) => asset.id === requestedScope)?.name;
      if (encounter === undefined) return;
      const candidates = requestedScope === scope ? assets : assetRecords.filter((asset) => asset.id !== requestedScope
        && asset.type !== "Encounter" && matchingOrderAssignments(asset, campaignId, actIndex, encounter).length);
      const ordered = orderedAssets(candidates, campaignId, actIndex, encounter);
      const from = ordered.findIndex((asset) => asset.id === orderButton.dataset.orderAsset);
      const to = from + Number(orderButton.dataset.orderDirection);
      if (from < 0 || to < 0 || to >= ordered.length) return;
      [ordered[from], ordered[to]] = [ordered[to], ordered[from]];
      ordered.forEach((asset, index) => {
        matchingOrderAssignments(asset, campaignId, actIndex, encounter).forEach((assignment) => { assignment.sortOrder = index; });
      });
      const openCards = [...panel.querySelectorAll(".asset-card")].filter((card) => card.querySelector("details")?.open).map((card) => card.dataset.assetCard);
      const movedId = orderButton.dataset.orderAsset;
      const direction = orderButton.dataset.orderDirection;
      if (!persistAssets()) window.alert("Couldn't save this order in the current browser; check the cloud sync status.");
      drawActPage(actIndex);
      panel.querySelectorAll(".asset-card").forEach((card) => {
        if (openCards.includes(card.dataset.assetCard)) card.querySelector("details").open = true;
      });
      const buttons = [...panel.querySelectorAll("[data-order-asset]")].filter((button) =>
        button.dataset.orderAsset === movedId && button.dataset.orderScope === requestedScope);
      (buttons.find((button) => button.dataset.orderDirection === direction && !button.disabled)
        || buttons.find((button) => !button.disabled))?.focus();
      return;
    }
    const editButton = event.target.closest("[data-edit-asset]");
    const deleteButton = event.target.closest("[data-delete-asset]");
    if (editButton) {
      beginAssetEdit(editButton.dataset.editAsset);
      return;
    }
    if (deleteButton) {
      const index = assetRecords.findIndex((asset) => asset.id === deleteButton.dataset.deleteAsset);
      if (index < 0 || !window.confirm(`Delete "${assetRecords[index].name}"?`)) return;
      assetRecords.splice(index, 1);
      persistAssets();
      renderCurrentPage();
    }
  });
  container.addEventListener("change", (event) => {
    const statusSelect = event.target.closest("[data-asset-status]");
    if (!statusSelect) return;
    const asset = assetRecords.find((record) => record.id === statusSelect.dataset.assetStatus);
    if (!asset) return;
    asset.status = statusSelect.value;
    // The same encounter can appear under several acts on the Campaign page.
    panel.querySelectorAll("[data-asset-status]").forEach((select) => {
      if (select.dataset.assetStatus === asset.id) select.value = asset.status;
    });
    if (!persistAssets()) window.alert("Couldn't save this status in the current browser.");
  });
}

function renderCurrentPage() {
  drawTabs();
  if (!getActiveCampaign() && currentTabKey !== "builder" && currentTabKey !== "assets") {
    panel.innerHTML = `<div class="act-content"><p>No active campaigns. Create or restore one in Campaign Builder.</p></div>`;
    updateOverview();
    return;
  }
  if (currentTabKey === "campaign") drawCampaignPage();
  else if (currentTabKey === "maps") drawMapViewer();
  else if (currentTabKey === "builder") drawCampaignBuilder();
  else if (currentTabKey === "assets") drawAssetLibrary();
  else drawActPage(Number(currentTabKey.slice(4)));
  updateOverview();
}

function updateOverview() {
  const label = document.querySelector("#active-campaign-label");
  const actCount = document.querySelector("#campaign-act-count");
  const campaign = getActiveCampaign();
  if (label) label.textContent = campaign?.name || "No active campaign";
  if (actCount) actCount.textContent = campaign ? `${getActCount(campaign)} ${getActCount(campaign) === 1 ? "act" : "acts"}` : "0 acts";
}
