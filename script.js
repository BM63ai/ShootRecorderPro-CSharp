const LEGACY_STORAGE_KEY = "photoshoot_recorder_v1";
const DYNAMIC_DROPDOWN_STORAGE_KEY = "shoot_recorder_dynamic_dropdowns_v1";
const DB_NAME = "shoot_recorder_db";
const DB_VERSION = 2;
const SHOOT_STORE = "shoots";
const PHOTO_STORE = "shootPhotos";

const form = document.getElementById("shootForm");
const shootId = document.getElementById("shootId");
const title = document.getElementById("title");
const date = document.getElementById("date");
const dateDisplay = document.getElementById("dateDisplay");
const datePickerModal = document.getElementById("datePickerModal");
const datePickerDayValue = document.getElementById("datePickerDayValue");
const datePickerMonthValue = document.getElementById("datePickerMonthValue");
const datePickerYearValue = document.getElementById("datePickerYearValue");
const datePickerDayPrev = document.getElementById("datePickerDayPrev");
const datePickerDayNext = document.getElementById("datePickerDayNext");
const datePickerMonthPrev = document.getElementById("datePickerMonthPrev");
const datePickerMonthNext = document.getElementById("datePickerMonthNext");
const datePickerYearPrev = document.getElementById("datePickerYearPrev");
const datePickerYearNext = document.getElementById("datePickerYearNext");
const datePickerCancel = document.getElementById("datePickerCancel");
const datePickerApply = document.getElementById("datePickerApply");
const startTime = document.getElementById("startTime");
const endTime = document.getElementById("endTime");
const locationField = document.getElementById("location");
const studio = document.getElementById("studio");
const imageCount = document.getElementById("imageCount");
const videoCount = document.getElementById("videoCount");
const modelRelease = document.getElementById("modelRelease");
const idPhoto = document.getElementById("idPhoto");
const client = document.getElementById("client");
const modelSlot = document.getElementById("modelSlot");
const modelName = document.getElementById("modelName");
const styleName = document.getElementById("styleName");
const setNo = document.getElementById("setNo");
const shootType = document.getElementById("shootType");
const cameraSlot = document.getElementById("cameraSlot");
const cameraName = document.getElementById("cameraName");
const lightingSlot = document.getElementById("lightingSlot");
const lightingName = document.getElementById("lightingName");
const shootStatus = document.getElementById("shootStatus");
const clientDeliveryStatus = document.getElementById("clientDeliveryStatus");
const contentShare = document.getElementById("contentShare");
const paidStatus = document.getElementById("paidStatus");
const paidAmount = document.getElementById("paidAmount");
const shootNotes = document.getElementById("shootNotes");
const shootNotesCount = document.getElementById("shootNotesCount");
const dynamicDropdownMenu = document.getElementById("dynamicDropdownMenu");
const imageLightbox = document.getElementById("imageLightbox");
const imageLightboxImg = document.getElementById("imageLightboxImg");
const imageLightboxClose = document.getElementById("imageLightboxClose");
const pickImageRootBtn = document.getElementById("pickImageRootBtn");
const imageDirectoryInput = document.getElementById("imageDirectoryInput");
const imageFolderStatus = document.getElementById("imageFolderStatus");
const photoInputs = [
  document.getElementById("photoOne"),
  document.getElementById("photoTwo"),
  document.getElementById("photoThree"),
  document.getElementById("photoFour")
];
const photoPreviews = Array.from(document.querySelectorAll("[data-photo-preview]"));
const shootListEl = document.getElementById("shootList");
const directoryStatus = document.getElementById("directoryStatus");
const search = document.getElementById("search");
const exportBtn = document.getElementById("exportBtn");
const importBtn = document.getElementById("importBtn");
const importFile = document.getElementById("importFile");
const formTitle = document.getElementById("formTitle");
const clearFormBtn = document.getElementById("clearFormBtn");
const clearImagesBtn = document.getElementById("clearImagesBtn");
const clearAllDataBtn = document.getElementById("clearAllDataBtn");
const newShootBtn = document.getElementById("newShootBtn");
const topSaveShootBtn = document.getElementById("topSaveShootBtn");
const topClearFormBtn = document.getElementById("topClearFormBtn");
const topClearImagesBtn = document.getElementById("topClearImagesBtn");
const databaseTab = document.getElementById("databaseTab");
const prevShootBtn = document.getElementById("prevShootBtn");
const nextShootBtn = document.getElementById("nextShootBtn");
const registerTab = document.getElementById("registerTab");
const unsavedEntryModal = document.getElementById("unsavedEntryModal");
const stayOnEntryBtn = document.getElementById("stayOnEntryBtn");
const discardEntryBtn = document.getElementById("discardEntryBtn");
const formPanel = document.getElementById("formPanel");
const databasePanel = document.getElementById("databasePanel");
const registerPanel = document.getElementById("registerPanel");
const pressHighlightButtons = [
  newShootBtn,
  topSaveShootBtn,
  topClearFormBtn,
  topClearImagesBtn,
  databaseTab,
  registerTab,
  clearFormBtn
].filter(Boolean);

let imageRootHandle = null;
let imageRootLabel = "";
let imageRootPath = "";
let imageFileIndex = [];
let currentPreviewUrls = [];
let currentPhotos = [];
let currentPhotoRefs = [];
let currentImagesCleared = false;
let lastFocusedEntryControl = null;
let currentSetStyles = {};
let currentSetTypes = {};
let currentModelNames = {};
let currentCameraNames = {};
let currentLightingNames = {};
let lightboxImages = [];
let lightboxIndex = 0;
let lightboxTouchStartX = 0;
let lightboxTouchStartY = 0;
let activeSetNo = "";
let activeModelSlot = "";
let activeCameraSlot = "";
let activeLightingSlot = "";
let registerHasRendered = false;
let visibleShootCount = 50;
let searchTimer = null;
let renderToken = 0;
let directoryShootIds = [];
let activeDirectoryShootId = "";
let dynamicDropdownValues = {};
let activeDynamicDropdown = null;
let dynamicDropdownPointerStart = null;
let dynamicDropdownPointerMoved = false;
let datePickerState = parseISODate(new Date().toISOString().slice(0, 10));
let stableIPadMiniLayout = false;
let stableIPadAir13Layout = false;

const SHOOT_RENDER_BATCH = 50;

function isIPadMiniLayout() {
  const width = Math.round(window.innerWidth || document.documentElement.clientWidth || 0);
  const height = Math.round(window.innerHeight || document.documentElement.clientHeight || 0);
  const shortSide = Math.min(width, height);
  const longSide = Math.max(width, height);
  const hasTouch = navigator.maxTouchPoints > 0 || window.matchMedia("(any-pointer: coarse)").matches;
  const detectedMini = hasTouch && shortSide >= 700 && shortSide <= 850 && longSide >= 1000 && longSide <= 1180;
  const keyboardShrunkMini = stableIPadMiniLayout && hasTouch && shortSide >= 420 && longSide >= 1000 && longSide <= 1180;

  stableIPadMiniLayout = detectedMini || keyboardShrunkMini;
  return stableIPadMiniLayout;
}

function isIPadAir13Layout() {
  const width = Math.round(window.innerWidth || document.documentElement.clientWidth || 0);
  const height = Math.round(window.innerHeight || document.documentElement.clientHeight || 0);
  const viewportShortSide = Math.min(width, height);
  const viewportLongSide = Math.max(width, height);
  const hasTouch = navigator.maxTouchPoints > 0 || window.matchMedia("(any-pointer: coarse)").matches;
  const detectedAir13 = hasTouch && viewportShortSide > 850 && viewportLongSide >= 1180;
  const keyboardShrunkAir13 = stableIPadAir13Layout && hasTouch && viewportShortSide >= 600;

  stableIPadAir13Layout = detectedAir13 || keyboardShrunkAir13;
  return stableIPadAir13Layout;
}

function modelSlotEmptyLabel() {
  return isIPadMiniLayout() ? "Model No." : "Select Model";
}

function emptyModelNamePlaceholder() {
  return isIPadMiniLayout() ? "Select Model" : "Select Model First";
}

function emptyStyleNamePlaceholder() {
  return isIPadMiniLayout() ? "Select Style" : "Select A Set First";
}

function unpaidAmountText() {
  const air13Landscape = isIPadAir13Layout() && window.matchMedia("(orientation: landscape)").matches;
  return isIPadMiniLayout() || air13Landscape ? "-" : "No Payment";
}

function isViewportZoomed() {
  const scale = window.visualViewport?.scale;
  return Number.isFinite(scale) && Math.abs(scale - 1) > 0.01;
}

function updateResponsiveFieldText() {
  if (isViewportZoomed()) return;

  const miniLayout = isIPadMiniLayout();
  const air13Layout = isIPadAir13Layout();
  const air13Portrait = air13Layout && window.matchMedia("(orientation: portrait)").matches;
  document.body.classList.toggle("ipad-mini-layout", miniLayout);
  document.body.classList.toggle("ipad-air-13-layout", air13Layout);
  applyIPadMiniControlSwap(miniLayout || air13Portrait, miniLayout || air13Portrait);

  const emptyModelOption = modelSlot?.querySelector('option[value=""]');
  if (emptyModelOption) emptyModelOption.textContent = modelSlotEmptyLabel();
  if (modelName && !activeModelSlot) modelName.placeholder = emptyModelNamePlaceholder();
  if (styleName && !activeSetNo) styleName.placeholder = emptyStyleNamePlaceholder();
  if (paidAmount && paidStatus?.value !== "Yes") paidAmount.value = unpaidAmountText();
  document.querySelectorAll(".record-model-release").forEach(valueNode => {
    const labelNode = valueNode.previousElementSibling;
    if (labelNode) labelNode.textContent = miniLayout ? "Release" : "Model Release";
  });
}

let ipadMiniControlsSwapped = false;
let paidStatusMiniField = null;
let paidAmountMiniField = null;
let paidLabelTextNode = null;
let paidLabelOriginalText = "";
let originalPaidFieldLabel = null;
let originalPaidInputs = null;
let originalReleasePhotoGroup = null;
let originalReleasePhotoInputs = null;

function fieldWrapperFor(control) {
  return control?.parentElement;
}

function subLabelFor(control) {
  return fieldWrapperFor(control)?.querySelector(".sub-label");
}

function firstLabelTextNode(label) {
  if (!label) return null;
  return Array.from(label.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
}

function ensureIPadMiniSwapFields() {
  if (paidStatusMiniField && paidAmountMiniField) return;

  paidStatusMiniField = document.createElement("span");
  const paidStatusLabel = document.createElement("span");
  paidStatusLabel.className = "sub-label";
  paidStatusLabel.textContent = "Paid";
  paidStatusMiniField.append(paidStatusLabel, paidStatus);

  paidAmountMiniField = document.createElement("span");
  paidAmountMiniField.className = "ipad-mini-paid-amount-field";
  const paidAmountLabel = document.createElement("span");
  paidAmountLabel.className = "sub-label";
  paidAmountLabel.textContent = "Amount";
  paidAmountMiniField.append(paidAmountLabel, paidAmount.closest(".paid-amount-wrap"));
}

function applyIPadMiniControlSwap(shouldSwap, useShortReleaseLabel = shouldSwap) {
  if (!originalReleasePhotoGroup) originalReleasePhotoGroup = modelRelease?.closest(".grouped-range");
  if (!originalReleasePhotoInputs) originalReleasePhotoInputs = originalReleasePhotoGroup?.querySelector(".split-inputs");
  const releasePhotoGroup = originalReleasePhotoGroup;
  const releasePhotoInputs = originalReleasePhotoInputs;
  const modelReleaseField = fieldWrapperFor(modelRelease);
  const idPhotoField = fieldWrapperFor(idPhoto);
  if (!originalPaidFieldLabel) originalPaidFieldLabel = paidStatus?.closest("label");
  if (!originalPaidInputs) originalPaidInputs = originalPaidFieldLabel?.querySelector(".paid-split-inputs");
  const paidFieldLabel = originalPaidFieldLabel;
  const paidInputs = originalPaidInputs;
  const paidAmountWrap = paidAmount?.closest(".paid-amount-wrap");
  const modelReleaseLabel = subLabelFor(modelRelease);

  if (!releasePhotoGroup || !releasePhotoInputs || !modelReleaseField || !idPhotoField || !paidFieldLabel || !paidInputs || !paidAmountWrap) {
    return;
  }

  if (shouldSwap) {
    ensureIPadMiniSwapFields();
    if (!paidLabelTextNode) {
      paidLabelTextNode = firstLabelTextNode(paidFieldLabel);
      paidLabelOriginalText = paidLabelTextNode?.nodeValue || "Paid";
    }
    if (paidLabelTextNode) paidLabelTextNode.nodeValue = "";

    if (!ipadMiniControlsSwapped) {
      releasePhotoInputs.append(paidStatusMiniField, paidAmountMiniField);
      paidInputs.append(modelReleaseField, idPhotoField);
      releasePhotoGroup.classList.add("ipad-mini-paid-group");
      paidFieldLabel.classList.add("ipad-mini-release-photo-field");
      ipadMiniControlsSwapped = true;
    }

    if (modelReleaseLabel) modelReleaseLabel.textContent = useShortReleaseLabel ? "Release" : "Model Release";
    return;
  }

  if (ipadMiniControlsSwapped) {
    releasePhotoInputs.append(modelReleaseField, idPhotoField);
    paidInputs.append(paidStatus, paidAmountWrap);
    releasePhotoGroup.classList.remove("ipad-mini-paid-group");
    paidFieldLabel.classList.remove("ipad-mini-release-photo-field");
    ipadMiniControlsSwapped = false;
  }

  if (paidLabelTextNode) paidLabelTextNode.nodeValue = paidLabelOriginalText;
  if (modelReleaseLabel) modelReleaseLabel.textContent = "Model Release";
}

function updateAppHeight() {
  if (isViewportZoomed()) return;

  const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  document.documentElement.style.setProperty("--app-height", `${Math.round(viewportHeight)}px`);
  requestAnimationFrame(updateLandscapeBottomGap);
}

function scheduleAppHeightUpdates() {
  [0, 60, 160, 320, 650, 1000].forEach(delay => {
    setTimeout(updateAppHeight, delay);
  });
}

function updateLandscapeBottomGap() {
  const isLandscapeFormLayout = window.matchMedia(
    "(pointer: coarse) and (orientation: landscape) and (min-width: 900px) and (max-height: 950px), (orientation: landscape) and (min-width: 1000px) and (max-width: 1200px) and (max-height: 820px)"
  ).matches;
  const imageSection = document.querySelector(".image-folder-section");

  if (!isLandscapeFormLayout || !formPanel.classList.contains("active") || !imageSection) {
    document.documentElement.style.setProperty("--landscape-bottom-gap", "0px");
    return;
  }

  const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  const gap = Math.max(0, Math.round(viewportHeight - imageSection.getBoundingClientRect().bottom - 4));
  document.documentElement.style.setProperty("--landscape-bottom-gap", `${gap}px`);
}

function nextFrame() {
  return new Promise(resolve => requestAnimationFrame(() => resolve()));
}

function fieldValue(field) {
  return field ? field.value.trim() : "";
}

function clearPressHighlight(button) {
  if (button) button.classList.remove("pressing");
}

function attachPressHighlight(button) {
  button.addEventListener("pointerdown", () => button.classList.add("pressing"));
  button.addEventListener("pointerup", () => clearPressHighlight(button));
  button.addEventListener("pointercancel", () => clearPressHighlight(button));
  button.addEventListener("pointerleave", () => clearPressHighlight(button));
  button.addEventListener("blur", () => clearPressHighlight(button));
  button.addEventListener("touchend", () => clearPressHighlight(button), { passive: true });
}

function setSelectValue(select, value) {
  if (!select) return;

  const clean = (value || "").trim();
  Array.from(select.options)
    .filter(option => option.dataset.dynamic === "true")
    .forEach(option => option.remove());

  if (clean && !Array.from(select.options).some(option => option.value === clean)) {
    const option = new Option(clean, clean);
    option.dataset.dynamic = "true";
    select.add(option);
  }

  select.value = clean;
}

const dynamicDropdowns = [
  { key: "clients", input: client },
  { key: "studios", input: studio },
  { key: "locations", input: locationField },
  { key: "modelNames", input: modelName, commit: saveCurrentModelName, normalWidth: true },
  { key: "styles", input: styleName, commit: saveCurrentSetStyle },
  { key: "cameraNames", input: cameraName, commit: saveCurrentCameraName },
  { key: "lightingNames", input: lightingName, commit: saveCurrentLightingName }
];

function normaliseSuggestion(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function loadDynamicDropdownValues() {
  try {
    const parsed = JSON.parse(localStorage.getItem(DYNAMIC_DROPDOWN_STORAGE_KEY) || "{}");
    dynamicDropdownValues = {};
    dynamicDropdowns.forEach(({ key }) => {
      dynamicDropdownValues[key] = Array.isArray(parsed[key])
        ? parsed[key].map(normaliseSuggestion).filter(Boolean)
        : [];
    });
  } catch {
    dynamicDropdownValues = {};
    dynamicDropdowns.forEach(({ key }) => {
      dynamicDropdownValues[key] = [];
    });
  }
}

function saveDynamicDropdownValues() {
  localStorage.setItem(DYNAMIC_DROPDOWN_STORAGE_KEY, JSON.stringify(dynamicDropdownValues));
}

function addDynamicDropdownValue(key, value) {
  const clean = normaliseSuggestion(value);
  if (!clean) return false;

  const values = dynamicDropdownValues[key] || [];
  if (values.some(item => item.toLowerCase() === clean.toLowerCase())) return false;

  values.push(clean);
  values.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  dynamicDropdownValues[key] = values;
  return true;
}

function removeDynamicDropdownValue(key, value) {
  const clean = normaliseSuggestion(value);
  const values = dynamicDropdownValues[key] || [];
  const nextValues = values.filter(item => item.toLowerCase() !== clean.toLowerCase());
  dynamicDropdownValues[key] = nextValues;
  saveDynamicDropdownValues();
  renderDynamicDropdownMenu();
}

function renderDynamicDropdown(key) {
  if (activeDynamicDropdown && activeDynamicDropdown.key === key) {
    renderDynamicDropdownMenu();
  }
}

function renderAllDynamicDropdowns() {
  dynamicDropdowns.forEach(({ key }) => renderDynamicDropdown(key));
}

function positionDynamicDropdownMenu() {
  if (!activeDynamicDropdown || !dynamicDropdownMenu || dynamicDropdownMenu.hidden) return;

  const rect = activeDynamicDropdown.input.getBoundingClientRect();
  const values = dynamicDropdownValues[activeDynamicDropdown.key] || [];
  const rowHeight = document.body.classList.contains("ipad-mini-layout") ? 38 : 56;
  const menuPadding = 10;
  const maxMenuHeight = (rowHeight * 5) + menuPadding;
  const expectedHeight = Math.min(maxMenuHeight, (values.length * rowHeight) + menuPadding);
  const viewport = window.visualViewport || {
    offsetTop: 0,
    height: window.innerHeight,
    width: window.innerWidth
  };
  const viewportTop = viewport.offsetTop || 0;
  const viewportBottom = viewportTop + viewport.height;
  const longest = values.reduce((length, value) => Math.max(length, String(value || "").length), 0);
  const miniMenuWidth = document.body.classList.contains("ipad-mini-layout")
    ? Math.min(260, viewport.width - 24)
    : rect.width;
  const keepInputWidth = activeDynamicDropdown.normalWidth &&
    !document.body.classList.contains("ipad-mini-layout");
  const desiredWidth = keepInputWidth
    ? rect.width
    : Math.max(rect.width, miniMenuWidth, Math.min(420, (longest * 8) + 58));
  const maxWidth = Math.max(rect.width, viewport.width - 24);
  const width = Math.min(desiredWidth, maxWidth);
  const left = Math.min(rect.left, viewport.width - width - 12);
  const belowSpace = viewportBottom - rect.bottom - 8;
  const aboveSpace = rect.top - viewportTop - 8;
  const placeAbove = belowSpace < Math.min(expectedHeight, 140) && aboveSpace > belowSpace;
  const availableHeight = Math.max(96, Math.min(maxMenuHeight, placeAbove ? aboveSpace : belowSpace));
  const top = placeAbove
    ? Math.max(viewportTop + 8, rect.top - availableHeight - 4)
    : Math.min(rect.bottom + 4, viewportBottom - availableHeight - 8);

  dynamicDropdownMenu.style.left = `${Math.max(12, left)}px`;
  dynamicDropdownMenu.style.top = `${top}px`;
  dynamicDropdownMenu.style.width = `${width}px`;
  dynamicDropdownMenu.style.maxHeight = `${availableHeight}px`;
}

function closeDynamicDropdownMenu() {
  activeDynamicDropdown = null;
  dynamicDropdownPointerStart = null;
  dynamicDropdownPointerMoved = false;
  if (dynamicDropdownMenu) {
    dynamicDropdownMenu.hidden = true;
    dynamicDropdownMenu.innerHTML = "";
  }
}

function dynamicDropdownPointerDown(event) {
  dynamicDropdownPointerStart = {
    x: event.clientX,
    y: event.clientY
  };
  dynamicDropdownPointerMoved = false;
}

function dynamicDropdownPointerMove(event) {
  if (!dynamicDropdownPointerStart) return;
  const distanceX = Math.abs(event.clientX - dynamicDropdownPointerStart.x);
  const distanceY = Math.abs(event.clientY - dynamicDropdownPointerStart.y);
  if (distanceX > 8 || distanceY > 8) {
    dynamicDropdownPointerMoved = true;
  }
}

function dynamicDropdownClickWasScroll(event) {
  if (!dynamicDropdownPointerMoved) return false;
  event.preventDefault();
  event.stopPropagation();
  dynamicDropdownPointerMoved = false;
  return true;
}

function renderDynamicDropdownMenu() {
  if (!activeDynamicDropdown || !dynamicDropdownMenu) return;

  const { key, input, commit } = activeDynamicDropdown;
  const term = normaliseSuggestion(input.value).toLowerCase();
  const values = (dynamicDropdownValues[key] || [])
    .filter(value => !term || value.toLowerCase().includes(term))
    .slice();

  dynamicDropdownMenu.innerHTML = "";

  if (!values.length) {
    closeDynamicDropdownMenu();
    return;
  }

  values.forEach(value => {
    const row = document.createElement("div");
    row.className = "dynamic-dropdown-row";

    const useButton = document.createElement("button");
    useButton.type = "button";
    useButton.className = "dynamic-dropdown-value";
    useButton.textContent = value;
    useButton.addEventListener("click", event => {
      if (dynamicDropdownClickWasScroll(event)) return;
      input.value = value;
      if (typeof commit === "function") commit();
      closeDynamicDropdownMenu();
      input.focus();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "dynamic-dropdown-delete";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `Delete ${value}`);
    deleteButton.addEventListener("click", event => {
      if (dynamicDropdownClickWasScroll(event)) return;
      event.stopPropagation();
      removeDynamicDropdownValue(key, value);
    });

    row.appendChild(useButton);
    row.appendChild(deleteButton);
    dynamicDropdownMenu.appendChild(row);
  });

  dynamicDropdownMenu.hidden = false;
  positionDynamicDropdownMenu();
}

function openDynamicDropdownMenu(dropdown) {
  if (!dropdown || !dropdown.input || dropdown.input.disabled) return;
  activeDynamicDropdown = dropdown;
  renderDynamicDropdownMenu();
}

function installDynamicDropdowns() {
  dynamicDropdowns.forEach(dropdown => {
    const { key, input, commit } = dropdown;
    if (!input) return;

    input.addEventListener("focus", () => openDynamicDropdownMenu(dropdown));
    input.addEventListener("input", () => openDynamicDropdownMenu(dropdown));
    input.addEventListener("keydown", event => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      if (input.disabled) return;

      if (typeof commit === "function") commit();
      if (addDynamicDropdownValue(key, input.value)) {
        saveDynamicDropdownValues();
        renderDynamicDropdown(key);
      }
    });
  });

  if (dynamicDropdownMenu) {
    dynamicDropdownMenu.addEventListener("mousedown", event => event.preventDefault());
    dynamicDropdownMenu.addEventListener("pointerdown", dynamicDropdownPointerDown);
    dynamicDropdownMenu.addEventListener("pointermove", dynamicDropdownPointerMove);
  }

  document.addEventListener("mousedown", event => {
    if (!activeDynamicDropdown) return;
    if (event.target === activeDynamicDropdown.input || dynamicDropdownMenu.contains(event.target)) return;
    closeDynamicDropdownMenu();
  });

  window.addEventListener("resize", closeDynamicDropdownMenu);
  window.addEventListener("scroll", event => {
    if (!activeDynamicDropdown) return;
    if (dynamicDropdownMenu && dynamicDropdownMenu.contains(event.target)) return;
    closeDynamicDropdownMenu();
  }, true);
}

function clearDynamicDropdownValues() {
  dynamicDropdownValues = {};
  dynamicDropdowns.forEach(({ key }) => {
    dynamicDropdownValues[key] = [];
  });
  saveDynamicDropdownValues();
  renderAllDynamicDropdowns();
}

function seedDynamicDropdownsFromShoot(shoot) {
  addDynamicDropdownValue("clients", shoot.client);
  addDynamicDropdownValue("studios", shoot.studio);
  addDynamicDropdownValue("locations", shoot.location);
  modelNameList(shoot).forEach(value => addDynamicDropdownValue("modelNames", value));
  setStyleList(shoot).forEach(value => addDynamicDropdownValue("styles", value));
  cameraNameList(shoot).forEach(value => addDynamicDropdownValue("cameraNames", value));
  lightingNameList(shoot).forEach(value => addDynamicDropdownValue("lightingNames", value));
}

async function seedDynamicDropdownsFromShoots() {
  const shoots = await loadShoots();
  shoots.forEach(seedDynamicDropdownsFromShoot);
  saveDynamicDropdownValues();
  renderAllDynamicDropdowns();
}

function updateShootNotesCount() {
  if (shootNotesCount) {
    shootNotesCount.textContent = String((shootNotes.value || "").length);
  }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(SHOOT_STORE)) {
        db.createObjectStore(SHOOT_STORE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(PHOTO_STORE)) {
        db.createObjectStore(PHOTO_STORE, { keyPath: "shootId" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withShootStore(mode, callback) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(SHOOT_STORE, mode);
    const store = transaction.objectStore(SHOOT_STORE);
    const result = callback(store);

    transaction.oncomplete = () => {
      db.close();
      resolve(result);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function withStores(mode, storeNames, callback) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeNames, mode);
    const stores = storeNames.map(name => transaction.objectStore(name));
    const result = callback(...stores);

    transaction.oncomplete = () => {
      db.close();
      resolve(result);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

function metadataOnly(shoot) {
  const metadata = { ...shoot };
  metadata.photoRefs = photoReferencesFromShoot(shoot);
  delete metadata.photos;
  delete metadata.clearExistingPhotos;
  metadata.photoCount = Math.max(
    Array.isArray(shoot.photos) ? shoot.photos.filter(Boolean).length : 0,
    metadata.photoRefs.length,
    metadata.photoCount || 0
  );
  return metadata;
}

function photoRecord(shoot) {
  return {
    shootId: shoot.id,
    photos: Array.isArray(shoot.photos) ? shoot.photos.filter(isStoredPhoto).slice(0, 4) : []
  };
}

async function loadShoots() {
  return withShootStore("readonly", store => {
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  });
}

async function getShoot(id) {
  return withShootStore("readonly", store => {
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  });
}

async function saveShoot(shoot) {
  const photoData = photoRecord(shoot);
  const existingShoot = shoot.id ? await getShoot(shoot.id).catch(() => null) : null;
  const clearExistingPhotos = Boolean(shoot.clearExistingPhotos);

  if (!clearExistingPhotos && !photoData.photos.length && shoot.id) {
    const existingPhotos = await getShootPhotos(shoot.id).catch(() => []);
    if (existingPhotos.length) {
      photoData.photos = existingPhotos;
    }
  }

  if (clearExistingPhotos) {
    shoot.photoRefs = [];
  } else if (!photoReferencesFromShoot(shoot).length && existingShoot) {
    shoot.photoRefs = photoReferencesFromShoot(existingShoot);
  }

  const shootMetadata = metadataOnly({ ...shoot, photos: photoData.photos });

  return withStores("readwrite", [SHOOT_STORE, PHOTO_STORE], (shootStore, photoStore) => {
    shootStore.put(shootMetadata);
    photoStore.put(photoData);
  });
}

async function deleteShoot(id) {
  return withStores("readwrite", [SHOOT_STORE, PHOTO_STORE], (shootStore, photoStore) => {
    shootStore.delete(id);
    photoStore.delete(id);
  });
}

async function replaceShoots(shoots) {
  return withStores("readwrite", [SHOOT_STORE, PHOTO_STORE], (shootStore, photoStore) => {
    shootStore.clear();
    photoStore.clear();
    shoots.forEach(shoot => {
      if (!shoot.id) shoot.id = uid();
      shootStore.put(metadataOnly(shoot));
      photoStore.put(photoRecord(shoot));
    });
  });
}

async function getShootPhotos(id) {
  return withStores("readonly", [PHOTO_STORE], photoStore => {
    return new Promise((resolve, reject) => {
      const request = photoStore.get(id);
      request.onsuccess = () => resolve((request.result && request.result.photos) || []);
      request.onerror = () => reject(request.error);
    });
  });
}

async function loadFullShoot(shoot) {
  return {
    ...shoot,
    photos: await getShootPhotos(shoot.id)
  };
}

async function loadFullShoots() {
  const shoots = await loadShoots();

  return Promise.all(shoots.map(loadFullShoot));
}

async function migratePhotosToPhotoStore() {
  const shoots = await loadShoots();
  const legacyPhotoShoots = shoots.filter(shoot => Array.isArray(shoot.photos));

  if (!legacyPhotoShoots.length) return;

  await withStores("readwrite", [SHOOT_STORE, PHOTO_STORE], (shootStore, photoStore) => {
    legacyPhotoShoots.forEach(shoot => {
      shootStore.put(metadataOnly(shoot));
      photoStore.put(photoRecord(shoot));
    });
  });
}

async function migrateLegacyShoots() {
  const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
  if (!legacy) return;

  try {
    const parsed = JSON.parse(legacy);
    if (Array.isArray(parsed) && parsed.length) {
      const currentShoots = await loadFullShoots();
      const merged = [...currentShoots];

      parsed.forEach(item => {
        if (!item.id) item.id = uid();
        const existingIndex = merged.findIndex(existing => existing.id === item.id);
        if (existingIndex >= 0) {
          merged[existingIndex] = item;
        } else {
          merged.push(item);
        }
      });

      await replaceShoots(merged);
    }

    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // Leave unreadable legacy data untouched rather than risking data loss.
  }
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function ordinalDay(day) {
  if (day > 3 && day < 21) return `${day}th`;
  const suffixes = ["th", "st", "nd", "rd"];
  return `${day}${suffixes[day % 10] || "th"}`;
}

function displayDate(dateValue) {
  if (!dateValue) return "No Date";
  const parts = dateValue.split("-");
  if (parts.length !== 3) return dateValue;

  const [year, month, day] = parts.map(Number);
  if (!year || !month || !day) return dateValue;

  const dateObject = new Date(year, month - 1, day);
  if (
    dateObject.getFullYear() !== year ||
    dateObject.getMonth() !== month - 1 ||
    dateObject.getDate() !== day
  ) {
    return dateValue;
  }

  const weekday = dateObject.toLocaleDateString("en-GB", { weekday: "long" });
  const monthName = dateObject.toLocaleDateString("en-GB", { month: "long" });
  return `${weekday} ${ordinalDay(day)} ${monthName} ${year}`;
}

function padDatePart(value) {
  return String(value).padStart(2, "0");
}

function parseISODate(value) {
  const parts = String(value || "").split("-").map(Number);
  if (parts.length !== 3 || parts.some(part => !Number.isInteger(part))) {
    return parseISODate(todayISO());
  }

  const [year, month, day] = parts;
  const dateObject = new Date(year, month - 1, day);
  if (
    dateObject.getFullYear() !== year ||
    dateObject.getMonth() !== month - 1 ||
    dateObject.getDate() !== day
  ) {
    return parseISODate(todayISO());
  }

  return { year, month, day };
}

function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function syncDatePickerFromDate() {
  datePickerState = parseISODate(date.value);
  renderDatePickerState();
}

function selectedDatePickerValue() {
  return [
    datePickerState.year,
    padDatePart(datePickerState.month),
    padDatePart(datePickerState.day)
  ].join("-");
}

function renderDatePickerState() {
  const maxDay = daysInMonth(datePickerState.year, datePickerState.month);
  if (datePickerState.day > maxDay) datePickerState.day = maxDay;
  const monthDate = new Date(2020, datePickerState.month - 1, 1);
  datePickerDayValue.textContent = padDatePart(datePickerState.day);
  datePickerMonthValue.textContent = monthDate.toLocaleDateString("en-GB", { month: "short" });
  datePickerYearValue.textContent = String(datePickerState.year);
}

function changeDatePickerPart(part, delta) {
  if (part === "day") {
    const currentDate = new Date(datePickerState.year, datePickerState.month - 1, datePickerState.day);
    currentDate.setDate(currentDate.getDate() + delta);
    datePickerState = {
      year: currentDate.getFullYear(),
      month: currentDate.getMonth() + 1,
      day: currentDate.getDate()
    };
  } else if (part === "month") {
    const targetMonthIndex = datePickerState.month - 1 + delta;
    const targetDate = new Date(datePickerState.year, targetMonthIndex, 1);
    datePickerState.year = targetDate.getFullYear();
    datePickerState.month = targetDate.getMonth() + 1;
    datePickerState.day = Math.min(datePickerState.day, daysInMonth(datePickerState.year, datePickerState.month));
  } else if (part === "year") {
    datePickerState.year = Math.min(2100, Math.max(1970, datePickerState.year + delta));
    datePickerState.day = Math.min(datePickerState.day, daysInMonth(datePickerState.year, datePickerState.month));
  }

  renderDatePickerState();
}

function openDatePicker() {
  syncDatePickerFromDate();
  datePickerModal.hidden = false;
  document.body.classList.add("lightbox-open");
  datePickerDayNext.focus();
}

function closeDatePicker() {
  datePickerModal.hidden = true;
  document.body.classList.remove("lightbox-open");
  dateDisplay.focus();
}

function applyDatePickerValue() {
  date.value = selectedDatePickerValue();
  updateDateDisplay();
  closeDatePicker();
}

function updateDateDisplay() {
  dateDisplay.value = date.value ? displayDate(date.value) : "";
}

function isDatePickerOpen() {
  return datePickerModal && !datePickerModal.hidden;
}

function canFocusFromEnter(element) {
  if (!element || element.disabled) return false;
  if (element.type === "hidden" || element.type === "file") return false;
  if (element.readOnly && element !== dateDisplay) return false;
  return element.offsetParent !== null;
}

function entryNavigationControls() {
  return Array.from(form.querySelectorAll("input, select, textarea"))
    .filter(canFocusFromEnter);
}

function focusNextEntryControl(currentControl) {
  const controls = entryNavigationControls();
  const currentIndex = controls.indexOf(currentControl);
  const nextControl = controls[currentIndex + 1];

  if (!nextControl) {
    currentControl.blur();
    return;
  }

  nextControl.focus();
  if (
    nextControl instanceof HTMLInputElement &&
    !nextControl.readOnly &&
    ["email", "number", "search", "tel", "text", "url"].includes(nextControl.type)
  ) {
    nextControl.select();
  }
}

function handleFormEnterKey(event) {
  if (event.key !== "Enter") return;

  const target = event.target;
  const submitButton = target && target.closest ? target.closest("button[type='submit']") : null;
  if (submitButton) return;

  event.preventDefault();
  if (target && canFocusFromEnter(target)) {
    focusNextEntryControl(target);
  }
}

function setView(view, options = {}) {
  const isRegister = view === "register";
  const isDatabase = view === "database";
  const isEntry = !isRegister && !isDatabase;
  if (!isRegister && !options.preserveDirectory) {
    unloadShootDirectory();
  }

  formPanel.classList.toggle("active", isEntry);
  databasePanel.classList.toggle("active", isDatabase);
  registerPanel.classList.toggle("active", isRegister);
  newShootBtn.classList.toggle("active", isEntry);
  newShootBtn.textContent = isEntry ? "Clear Entry" : "New Entry";
  databaseTab.classList.toggle("active", isDatabase);
  registerTab.classList.toggle("active", isRegister);
  requestAnimationFrame(updateLandscapeBottomGap);
}

function unloadShootDirectory() {
  renderToken++;
  clearTimeout(searchTimer);
  registerHasRendered = false;
  visibleShootCount = SHOOT_RENDER_BATCH;
  directoryShootIds = [];
  activeDirectoryShootId = "";
  setDirectoryLoading(false);
  shootListEl.className = "shoot-register empty";
  shootListEl.innerHTML = "<p>Open Shoot Directory To Load Saved Shoots.</p>";
}

function setDirectoryLoading(isLoading) {
  directoryStatus.textContent = isLoading ? "Loading..." : "";
  directoryStatus.classList.toggle("active", isLoading);
}

function focusAppWindow() {
  if (window.shootRecorderDesktop && typeof window.shootRecorderDesktop.focusApp === "function") {
    window.shootRecorderDesktop.focusApp().catch(() => {});
  }
}

function forceControlFocus(control) {
  if (!control || control.disabled) return;
  requestAnimationFrame(() => {
    control.focus({ preventScroll: true });
  });
}

function setLastFocusedEntryControl(control) {
  if (!control || !form.contains(control)) return;
  if (lastFocusedEntryControl && lastFocusedEntryControl !== control) {
    lastFocusedEntryControl.classList.remove("clear-target");
  }
  lastFocusedEntryControl = control;
  lastFocusedEntryControl.classList.add("clear-target");
}

function clearLastFocusedEntryControl() {
  if (lastFocusedEntryControl) {
    lastFocusedEntryControl.classList.remove("clear-target");
  }
  lastFocusedEntryControl = null;
}

function installInputFocusFix() {
  document.addEventListener("pointerdown", event => {
    const control = event.target.closest("input:not([type='file']), textarea, select");
    forceControlFocus(control);
  }, true);
}

function clearCurrentEntryControl() {
  if (!formPanel.classList.contains("active")) {
    clearForm();
    return;
  }

  const activeControl = document.activeElement;
  const control = activeControl && form.contains(activeControl) ? activeControl : lastFocusedEntryControl;
  if (!control || !form.contains(control)) return;
  if (control.type === "hidden" || control.type === "file" || control.type === "submit" || control.type === "button") return;

  if (control.tagName === "SELECT") {
    control.selectedIndex = 0;
  } else if (control === dateDisplay || control === date) {
    date.value = "";
    updateDateDisplay();
  } else {
    control.value = "";
  }

  control.dispatchEvent(new Event("input", { bubbles: true }));
  control.dispatchEvent(new Event("change", { bubbles: true }));
  forceControlFocus(control);
}

function clearCurrentImages() {
  revokePreviewUrls();
  currentPhotos.forEach(revokePhotoUrl);
  currentPhotos = [];
  currentPhotoRefs = [];
  currentImagesCleared = true;
  photoInputs.forEach(input => {
    input.value = "";
  });
  renderPhotoPreviews();
}

function hasMapValue(map) {
  return Object.values(map || {}).some(value => String(value || "").trim());
}

function hasUnsavedEntryDetails() {
  if (!formPanel.classList.contains("active")) return false;

  const textFields = [
    title,
    client,
    studio,
    locationField,
    modelName,
    styleName,
    imageCount,
    videoCount,
    startTime,
    endTime,
    cameraName,
    lightingName,
    shootNotes
  ];

  return Boolean(
    shootId.value ||
    textFields.some(field => String(field.value || "").trim()) ||
    (date.value && date.value !== todayISO()) ||
    modelSlot.value ||
    setNo.value ||
    shootType.value !== "Stills" ||
    cameraSlot.value ||
    lightingSlot.value ||
    modelRelease.value !== "No" ||
    idPhoto.value !== "No" ||
    shootStatus.value !== "Unedited" ||
    clientDeliveryStatus.value !== "Not Delivered" ||
    contentShare.value !== "No" ||
    paidStatus.value !== "No" ||
    (paidStatus.value === "Yes" && String(paidAmount.value || "").trim()) ||
    currentPhotos.some(Boolean) ||
    currentPhotoRefs.some(Boolean) ||
    hasMapValue(currentModelNames) ||
    hasMapValue(currentSetStyles) ||
    hasMapValue(currentSetTypes) ||
    hasMapValue(currentCameraNames) ||
    hasMapValue(currentLightingNames)
  );
}

function showUnsavedEntryModal() {
  return new Promise(resolve => {
    unsavedEntryModal.hidden = false;

    const finish = shouldDiscard => {
      unsavedEntryModal.hidden = true;
      stayOnEntryBtn.removeEventListener("click", stay);
      discardEntryBtn.removeEventListener("click", discard);
      unsavedEntryModal.removeEventListener("click", backdrop);
      document.removeEventListener("keydown", escape);
      resolve(shouldDiscard);
    };

    const stay = () => finish(false);
    const discard = () => finish(true);
    const backdrop = event => {
      if (event.target === unsavedEntryModal) finish(false);
    };
    const escape = event => {
      if (event.key === "Escape" && !unsavedEntryModal.hidden) finish(false);
    };

    stayOnEntryBtn.addEventListener("click", stay);
    discardEntryBtn.addEventListener("click", discard);
    unsavedEntryModal.addEventListener("click", backdrop);
    document.addEventListener("keydown", escape);
    forceControlFocus(stayOnEntryBtn);
  });
}

async function confirmDiscardActiveEntry() {
  if (!hasUnsavedEntryDetails()) return true;

  const shouldLeave = await showUnsavedEntryModal();
  if (shouldLeave) {
    clearForm({ focus: false, showEntry: false });
  }
  return shouldLeave;
}

function equipmentParts(shoot) {
  const slotEquipment = [
    ...cameraNameList(shoot),
    ...lightingNameList(shoot)
  ];

  if (slotEquipment.length) {
    return slotEquipment.filter(Boolean);
  }

  if (Array.isArray(shoot.equipment)) {
    return shoot.equipment.filter(Boolean);
  }

  return [
    shoot.cameraOne,
    shoot.cameraTwo,
    shoot.cameraThree,
    shoot.cameraFour,
    shoot.cameraFive,
    shoot.cameraSix,
    shoot.lightingOne,
    shoot.lightingTwo,
    shoot.lightingThree,
    shoot.lightingFour,
    shoot.lightingFive,
    shoot.lightingSix,
    shoot.gear
  ].filter(Boolean);
}

function equipmentText(shoot) {
  return equipmentParts(shoot).join(", ");
}

function equipmentItems(values) {
  return values.map(value => value && value.trim()).filter(Boolean);
}

function renderEquipmentChips(container, values, emptyText) {
  container.innerHTML = "";
  const items = equipmentItems(values);

  if (!items.length) {
    const empty = document.createElement("span");
    empty.className = "equipment-empty";
    empty.textContent = emptyText;
    container.appendChild(empty);
    return;
  }

  items.forEach(item => {
    const chip = document.createElement("span");
    chip.className = "equipment-chip";
    chip.textContent = item;
    container.appendChild(chip);
  });
}

function renderEquipmentText(container, values, emptyText) {
  const items = equipmentItems(values);
  container.textContent = items.length ? items.join(", ") : emptyText;
}

function directoryVisibleEquipmentItems(values) {
  const items = equipmentItems(values).slice(0, 4);
  const totalTextLength = items.reduce((total, item) => total + item.length, 0);

  return items.length === 4 && totalTextLength > 30 ? items.slice(0, 3) : items;
}

function directoryCameraItems(shoot) {
  return directoryVisibleEquipmentItems(
    equipmentItems(cameraNameList(shoot))
      .filter(item => !item.toLowerCase().startsWith("iphone"))
  );
}

function directoryLightingItems(shoot) {
  return directoryVisibleEquipmentItems(lightingNameList(shoot));
}

function setStyleCount(shoot) {
  return Object.values(shoot.setStyles || {})
    .filter(value => String(value || "").trim())
    .length;
}

function setStyleList(shoot) {
  const seen = new Set();

  return Object.values(shoot.setStyles || {})
    .flatMap(value => String(value || "").split(","))
    .map(value => value.trim())
    .filter(value => {
      const key = value.toLowerCase();
      if (!value || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function setTypeMapFromShoot(shoot) {
  const setTypes = { ...(shoot.setTypes || {}) };
  if (shoot.setNo && shoot.shootType && !setTypes[shoot.setNo]) {
    setTypes[shoot.setNo] = shoot.shootType;
  }
  return setTypes;
}

function setTypeList(shoot) {
  const mappedValues = Object.values(setTypeMapFromShoot(shoot));
  const values = (mappedValues.length ? mappedValues : [shoot.shootType])
    .map(value => String(value || "").trim())
    .filter(Boolean);
  const hasVideo = values.some(value => value.toLowerCase() === "video");
  const hasStills = values.some(value => value.toLowerCase() === "stills");

  if (hasVideo && hasStills) return ["Video", "Stills"];
  if (hasVideo) return ["Video"];
  if (hasStills) return ["Stills"];
  return [];
}

function shootTypeDisplay(shoot) {
  const types = setTypeList(shoot);
  if (types.length === 2) return "Video & Stills";
  return types[0] || "Stills";
}

function fitStyleSummary(element, styles) {
  element.textContent = "";

  if (!styles.length) {
    element.textContent = "Not Recorded";
    return;
  }

  const visible = [];

  styles.forEach(style => {
    visible.push(style);
    element.textContent = visible.join(", ");

    if (element.scrollWidth > element.clientWidth) {
      visible.pop();
      element.textContent = visible.join(", ");
    }
  });
}

function compressImage(file, maxSize = 1200, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = event => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;

        if (width > height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height >= width && height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };

      img.onerror = reject;
      img.src = event.target.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const IMAGE_FILE_PATTERN = /\.(avif|gif|jpe?g|png|webp)$/i;

function safeFolderName(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function revokePreviewUrls() {
  currentPreviewUrls.forEach(url => URL.revokeObjectURL(url));
  currentPreviewUrls = [];
}

function revokePhotoUrl(value) {
  if (typeof value === "string" && value.startsWith("blob:")) {
    URL.revokeObjectURL(value);
  }
}

function isImageBlob(value) {
  return value instanceof Blob && String(value.type || "").startsWith("image/");
}

function isDataImage(value) {
  return typeof value === "string" && /^data:image\/[a-z0-9.+-]+;base64,/i.test(value);
}

function isStoredPhoto(value) {
  return isImageBlob(value) || isDataImage(value);
}

function readBlobAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(new Error("This browser could not read the selected image.")));
    reader.readAsDataURL(blob);
  });
}

async function compressImageForJson(photo, options = {}) {
  if (isDataImage(photo)) return photo;
  if (!isImageBlob(photo)) return "";

  const maxSide = options.maxSide || 1400;
  const quality = options.quality || 0.78;
  const outputType = options.type || "image/jpeg";
  const objectUrl = URL.createObjectURL(photo);

  try {
    const image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.addEventListener("load", () => resolve(img));
      img.addEventListener("error", () => reject(new Error("This browser could not decode the selected image.")));
      img.src = objectUrl;
    });
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth || 1, image.naturalHeight || 1));
    const width = Math.max(1, Math.round((image.naturalWidth || 1) * scale));
    const height = Math.max(1, Math.round((image.naturalHeight || 1) * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(image, 0, 0, width, height);
    const dataUrl = canvas.toDataURL(outputType, quality);
    if (isDataImage(dataUrl)) return dataUrl;
  } catch {
    // Fall back to original image data when canvas conversion is unavailable.
  } finally {
    URL.revokeObjectURL(objectUrl);
  }

  return readBlobAsDataUrl(photo);
}

async function normalisePhotoForStorage(photo) {
  return compressImageForJson(photo);
}

function normalisePath(value) {
  return String(value || "")
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/\/+/g, "/")
    .trim();
}

function stripRootFolder(relativePath) {
  const parts = normalisePath(relativePath).split("/").filter(Boolean);
  return parts.length > 1 ? parts.slice(1).join("/") : parts.join("/");
}

function imageRootInfo() {
  const root = normalisePath(imageRootPath || imageRootLabel);
  return {
    shootImages: root,
    label: imageRootLabel || root,
    path: root
  };
}

function imageRootValueFromShoot(shoot = {}) {
  const folders = shoot.imageFolders || {};
  return normalisePath(
    shoot.imageRootFolder ||
    shoot.imageRootPath ||
    shoot.imageFolder ||
    folders.shootImages ||
    folders.shoots ||
    folders.images ||
    imageRootPath ||
    imageRootLabel ||
    ""
  );
}

function applyImageRootInfo(value = {}) {
  const folders = value.imageFolders || {};
  const root = normalisePath(
    value.imageRootFolder ||
    value.imageRootPath ||
    value.imageFolder ||
    folders.shootImages ||
    folders.shoots ||
    folders.images ||
    ""
  );

  if (!root) return;

  imageRootPath = root;
  imageRootLabel = value.imageRootName || value.imageRootLabel || root.split("/").filter(Boolean).pop() || root;

  if (!imageFileIndex.length) {
    updateImageFolderStatus(`Legacy image folder expected: ${imageRootPath}. Use Load Legacy Folder only for older path-based backups.`);
  }
}

function stripKnownImageRoot(reference) {
  const ref = normalisePath(reference);
  const root = normalisePath(imageRootPath || imageRootLabel);

  if (!root || ref === root) return ref;
  return ref.startsWith(`${root}/`) ? ref.slice(root.length + 1) : ref;
}

function rootRelativePhotoReference(reference, rootInfo = imageRootInfo()) {
  const ref = normalisePhotoReference(reference);
  const root = normalisePath(rootInfo.path || rootInfo.shootImages || imageRootPath || imageRootLabel);

  if (!ref || !root || ref === root || ref.startsWith(`${root}/`)) return ref;
  return `${root}/${ref}`;
}

function normalisePhotoReference(value) {
  if (!value) return "";

  if (typeof value === "string") {
    const text = normalisePath(value);
    if (!text || text.startsWith("data:image/") || text.startsWith("blob:")) return "";
    return text;
  }

  if (typeof value === "object") {
    return normalisePhotoReference(value.relativePath || value.path || value.location || value.file || "");
  }

  return "";
}

function photoReferencesFromShoot(shoot = {}) {
  const sources = [
    ...(Array.isArray(shoot.photoRefs) ? shoot.photoRefs : []),
    ...(Array.isArray(shoot.photos) ? shoot.photos : []),
    ...(Array.isArray(shoot.imageLocations) ? shoot.imageLocations : [])
  ];
  const refs = [];

  sources.forEach(source => {
    const ref = normalisePhotoReference(source);
    if (ref && !refs.includes(ref)) refs.push(ref);
  });

  return refs.slice(0, 4);
}

function photoReferenceForFile(file) {
  if (!file) return "";
  const fileName = normalisePath(file.name);

  const directPath = normalisePath(file.webkitRelativePath);
  if (directPath) {
    const exact = imageFileIndex.find(item => {
      return item.sourcePath === directPath || item.relativePath === directPath || item.relativePath === stripRootFolder(directPath);
    });
    return exact ? exact.relativePath : stripRootFolder(directPath);
  }

  const byFileDetails = imageFileIndex.find(item => {
    return item.name === file.name &&
      (!item.size || !file.size || item.size === file.size) &&
      (!item.lastModified || !file.lastModified || item.lastModified === file.lastModified);
  });

  if (byFileDetails) return byFileDetails.relativePath;

  const byName = imageFileIndex.filter(item => item.name === file.name);
  if (byName.length === 1) return byName[0].relativePath;

  return fileName;
}

function photoLocationsFromReferences(refs, rootInfo = imageRootInfo()) {
  const rootPath = normalisePath(rootInfo.path || rootInfo.shootImages || "");

  return refs
    .map(reference => {
      const ref = normalisePhotoReference(reference);
      const path = rootPath && ref && ref !== rootPath && !ref.startsWith(`${rootPath}/`)
        ? `${rootPath}/${ref}`
        : ref;
      if (!path) return null;

      const relativePath = rootPath && path.startsWith(`${rootPath}/`)
        ? path.slice(rootPath.length + 1)
        : stripKnownImageRoot(path);

      return {
        imageFolder: rootPath,
        relativePath,
        path
      };
    })
    .filter(Boolean)
    .slice(0, 4);
}

function backupImageFolderFromFileName(fileName = "") {
  const baseName = String(fileName || "")
    .split(/[\\/]/)
    .pop()
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\bmobile\b/ig, "")
    .replace(/\bready\b/ig, "")
    .replace(/\b\d{4} \d{2} \d{2}\b/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return baseName ? `Images/${baseName}` : "";
}

function relocatePhotoReference(reference, imageFolder = "") {
  const ref = normalisePhotoReference(reference);
  const folder = normalisePath(imageFolder);

  if (!ref || !folder || ref.startsWith(`${folder}/`)) return ref;

  const folderRoot = folder.split("/")[0];
  if (folderRoot && ref.startsWith(`${folderRoot}/`)) {
    const remainder = ref.slice(folderRoot.length + 1);
    if (remainder && !remainder.includes("/")) return `${folder}/${remainder}`;
  }

  return ref;
}

function directPhotoSourceCandidates(reference, shoot = {}) {
  const ref = normalisePhotoReference(reference);
  if (!ref) return [];
  if (/^(data:image\/|blob:|https?:|file:)/i.test(ref)) return [ref];

  const normalized = ref.replace(/^\.\//, "").replace(/^\.\.\//, "");
  const candidates = [normalized];
  const imageFolder = imageRootValueFromShoot(shoot);
  const relocated = relocatePhotoReference(normalized, imageFolder);
  if (relocated && relocated !== normalized) candidates.push(relocated);
  if (!normalized.startsWith("Images/")) candidates.push(`Images/${normalized}`);

  return [...new Set(candidates.filter(Boolean))];
}

function imageEntryForReference(reference) {
  const ref = stripKnownImageRoot(normalisePhotoReference(reference));
  if (!ref || !imageFileIndex.length) return null;

  return imageFileIndex.find(item => {
    const itemSource = stripKnownImageRoot(item.sourcePath);
    const itemRelative = stripKnownImageRoot(item.relativePath);
    return item.relativePath === ref ||
      item.sourcePath === ref ||
      item.name === ref ||
      itemRelative === ref ||
      itemSource === ref ||
      stripRootFolder(item.sourcePath) === ref ||
      item.relativePath.endsWith(`/${ref}`) ||
      ref.endsWith(`/${item.relativePath}`);
  }) || null;
}

function imageEntriesForReferences(shoot = {}) {
  return photoReferencesFromShoot(shoot)
    .map(imageEntryForReference)
    .filter(Boolean)
    .slice(0, 4);
}

async function photosFromReferences(shoot = {}) {
  const entries = imageEntriesForReferences(shoot);
  const photos = [];

  for (const entry of entries) {
    try {
      const file = entry.file || (entry.handle && await entry.handle.getFile());
      if (file) photos.push(file);
    } catch {
      // Ignore missing files; the user can reload the root folder or reselect the image.
    }
  }

  return photos;
}

function testImageBlob(index) {
  const colours = ["#f4f1e8", "#5b8def", "#4b8f72", "#c95f5f"];
  const colour = colours[index % colours.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240"><rect width="320" height="240" fill="${colour}"/><circle cx="160" cy="120" r="64" fill="#11151a"/><text x="160" y="132" text-anchor="middle" font-family="Arial" font-size="44" font-weight="700" fill="#ffffff">${index + 1}</text></svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}

function writeSelfTestResult(result) {
  const existing = document.getElementById("selfTestResult");
  const node = existing || document.createElement("pre");
  node.id = "selfTestResult";
  node.textContent = JSON.stringify(result, null, 2);

  if (!existing) {
    node.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9999;margin:0;padding:12px;background:#111;color:#fff;font:12px monospace;white-space:pre-wrap;";
    document.body.appendChild(node);
  }

  document.title = result.pass ? "SELFTEST PASS" : "SELFTEST FAIL";
}

async function runImageEditSelfTest() {
  const id = "sr-image-edit-self-test";
  const looseId = "sr-loose-image-reference-self-test";
  imageRootLabel = "Images";
  imageRootPath = "Images";
  const refs = ["SelfTest/image-1.svg", "SelfTest/image-2.svg", "SelfTest/image-3.svg", "SelfTest/image-4.svg"];
  const files = refs.map((ref, index) => {
    return new File([testImageBlob(index)], ref.split("/").pop(), {
      type: "image/svg+xml",
      lastModified: 1000 + index
    });
  });

  imageFileIndex = refs.map((ref, index) => ({
    name: files[index].name,
    relativePath: ref,
    sourcePath: ref,
    folderPath: "SelfTest",
    size: files[index].size,
    lastModified: files[index].lastModified,
    file: files[index]
  }));

  await deleteShoot(id).catch(() => {});
  await deleteShoot(looseId).catch(() => {});

  await saveShoot({
    id,
    title: "Image Edit Self Test",
    date: todayISO(),
    startTime: "09:00",
    endTime: "10:00",
    location: "Test Studio",
    imageCount: "4",
    videoCount: "0",
    client: "Self Test",
    modelNames: { "Model 1": "Test Model" },
    setNo: "Shoot Set 1",
    setStyles: { "Shoot Set 1": "Portrait" },
    cameraNames: { "Camera 1": "Test Camera" },
    lightingNames: { "Lighting 1": "Test Light" },
    photoRefs: refs,
    photos: files,
    updatedAt: new Date().toISOString()
  });

  const looseFile = new File([testImageBlob(0)], "loose-image.svg", {
    type: "image/svg+xml",
    lastModified: 9001
  });
  const loosePhotoRef = photoReferenceForFile(looseFile);

  await saveShoot({
    id: looseId,
    title: "Loose Image Reference Self Test",
    date: todayISO(),
    startTime: "10:00",
    endTime: "11:00",
    location: "Test Studio",
    imageCount: "1",
    videoCount: "0",
    client: "Self Test",
    photoRefs: [loosePhotoRef],
    photos: [looseFile],
    updatedAt: new Date().toISOString()
  });

  const savedFullShoot = await loadFullShoot((await loadShoots()).find(shoot => shoot.id === id));
  const exportedShoot = await currentBackupShoot(savedFullShoot);
  const exportedRootInfo = imageRootInfo();
  const exportedJsonHasRootInfo = exportedRootInfo.shootImages === "Images" &&
    exportedRootInfo.path === "Images";
  const exportedBackupMeta = {
    imageFolders: imageRootInfo(),
    imageFolder: imageRootInfo().path.replace(/\//g, "\\"),
    imageRootFolder: imageRootInfo().path
  };
  const exportedJsonHasImageFolder = exportedBackupMeta.imageFolder === "Images";
  applyImageRootInfo({
    imageFolder: "Images\\Legacy Shoots"
  });
  const importedLegacyImageFolder = imageRootPath === "Images/Legacy Shoots";
  imageRootLabel = "Images";
  imageRootPath = "Images";
  const exportedJsonHasEmbeddedPhotos = exportedShoot.photos.length === 4 &&
    exportedShoot.photoRefs.length === 0 &&
    exportedShoot.imageLocations.length === 0 &&
    exportedShoot.photos.every(isDataImage);
  const exportedJsonHasImageLocations = exportedShoot.imageFolder === "Images" &&
    exportedShoot.imageRootFolder === "Images";
  const looseExportedShoot = await currentBackupShoot(await loadFullShoot((await loadShoots()).find(shoot => shoot.id === looseId)));
  const exportedJsonHasLooseEmbeddedPhoto = looseExportedShoot.photos.length === 1 &&
    looseExportedShoot.photoRefs.length === 0 &&
    looseExportedShoot.imageLocations.length === 0 &&
    looseExportedShoot.photos.every(isDataImage);
  const inferredAdultFolder = backupImageFolderFromFileName("Adult Shoots Mobile.json");
  const importedAdultShoot = normaliseImportedShoot({
    id: "adult-import-path-test",
    title: "Loz Lorrimar",
    photos: ["Images/Loz Lorrimar-sr_77gg5g5uya6ktp5i0y-photo-1.jpg"]
  }, inferredAdultFolder);
  const importedAdultJsonPathRelocated = inferredAdultFolder === "Images/Adult Shoots" &&
    importedAdultShoot.photoRefs[0] === "Images/Adult Shoots/Loz Lorrimar-sr_77gg5g5uya6ktp5i0y-photo-1.jpg" &&
    importedAdultShoot.imageLocations[0].path === "Images/Adult Shoots/Loz Lorrimar-sr_77gg5g5uya6ktp5i0y-photo-1.jpg";

  const newerNavigationShoot = normaliseImportedShoot({
    ...exportedShoot,
    id: "sr-navigation-newer-self-test",
    title: "Navigation Newer Self Test",
    date: "2099-01-01",
    photos: []
  });
  const olderNavigationShoot = normaliseImportedShoot({
    ...exportedShoot,
    id: "sr-navigation-older-self-test",
    title: "Navigation Older Self Test",
    date: "2000-01-01",
    photos: []
  });

  await replaceShoots([
    newerNavigationShoot,
    normaliseImportedShoot(exportedShoot),
    olderNavigationShoot
  ]);

  const metadata = (await loadShoots()).find(shoot => shoot.id === id);
  const storedPhotos = await getShootPhotos(id);
  const importedRefs = photoReferencesFromShoot(metadata);

  setView("register");
  await renderShoots();
  for (let attempt = 0; attempt < 8; attempt += 1) {
    await nextFrame();
    if (document.querySelectorAll(".shoot-record .record-photos img").length >= 4) break;
  }
  const directoryImageNodes = Array.from(document.querySelectorAll(".shoot-record .record-photos img"));
  const directoryImages = directoryImageNodes.length;
  const firstLightboxSrc = directoryImageNodes[0] && (directoryImageNodes[0].currentSrc || directoryImageNodes[0].src);
  const secondLightboxSrc = directoryImageNodes[1] && (directoryImageNodes[1].currentSrc || directoryImageNodes[1].src);
  if (directoryImageNodes[0]) openImageLightboxForImage(directoryImageNodes[0]);
  navigateImageLightbox(1);
  const lightboxNextWorks = imageLightboxImg.src === secondLightboxSrc;
  navigateImageLightbox(-1);
  const lightboxPreviousWorks = imageLightboxImg.src === firstLightboxSrc;
  closeImageLightbox();

  await fillForm(await loadFullShoot(metadata));
  await nextFrame();
  await nextFrame();
  const editNavigationWorks = prevShootBtn.dataset.shootId === newerNavigationShoot.id &&
    nextShootBtn.dataset.shootId === olderNavigationShoot.id &&
    !prevShootBtn.disabled &&
    !nextShootBtn.disabled;
  const editPreviews = photoPreviews.filter(preview => {
    return preview.classList.contains("has-photo") && preview.style.backgroundImage.includes("data:image/");
  }).length;

  const fullShoot = await loadFullShoot(metadata);
  const loadedPhotos = fullShoot.photos.filter(isDataImage).length;
  const pass = exportedJsonHasEmbeddedPhotos &&
    exportedJsonHasImageLocations &&
    exportedJsonHasRootInfo &&
    exportedJsonHasImageFolder &&
    importedLegacyImageFolder &&
    exportedJsonHasLooseEmbeddedPhoto &&
    importedAdultJsonPathRelocated &&
    editNavigationWorks &&
    storedPhotos.length === 4 &&
    importedRefs.length === 0 &&
    loadedPhotos === 4 &&
    directoryImages === 4 &&
    lightboxNextWorks &&
    lightboxPreviousWorks &&
    editPreviews === 4;

  writeSelfTestResult({
    pass,
    exportedJsonHasRootInfo,
    exportedJsonHasImageFolder,
    importedLegacyImageFolder,
    exportedJsonHasEmbeddedPhotos,
    exportedJsonHasImageLocations,
    exportedJsonHasLooseEmbeddedPhoto,
    importedAdultJsonPathRelocated,
    editNavigationWorks,
    loosePhotoRef,
    importedRefs: importedRefs.length,
    storedPhotos: storedPhotos.length,
    loadedPhotos,
    directoryImages,
    lightboxNextWorks,
    lightboxPreviousWorks,
    editPreviews,
    horizontalScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    viewportWidth: document.documentElement.clientWidth
  });
}

function updateImageFolderStatus(message) {
  if (!imageFolderStatus) return;
  imageFolderStatus.textContent = message;
}

function setImageFolderIndex(files, label, rootPath = "") {
  imageFileIndex = files
    .filter(item => item && item.name && IMAGE_FILE_PATTERN.test(item.name))
    .sort((a, b) => a.relativePath.localeCompare(b.relativePath, undefined, { numeric: true, sensitivity: "base" }));
  imageRootLabel = label || "";
  imageRootPath = normalisePath(rootPath || label || imageRootPath);
  updateImageFolderStatus(imageFileIndex.length
    ? `${imageRootLabel || "Image folder"} loaded. ${imageFileIndex.length} image file${imageFileIndex.length === 1 ? "" : "s"} available.`
    : "No supported images found in that folder.");
  renderPhotoPreviews();
  if (registerPanel.classList.contains("active")) renderShoots();
}

async function indexDirectoryHandle(directoryHandle, prefix = "") {
  const files = [];

  for await (const [name, handle] of directoryHandle.entries()) {
    const relativePath = prefix ? `${prefix}/${name}` : name;
    if (handle.kind === "directory") {
      files.push(...await indexDirectoryHandle(handle, relativePath));
    } else if (handle.kind === "file" && IMAGE_FILE_PATTERN.test(name)) {
      const file = await handle.getFile();
      files.push({
        name,
        relativePath,
        sourcePath: relativePath,
        folderPath: prefix,
        size: file.size,
        lastModified: file.lastModified,
        handle
      });
    }
  }

  return files;
}

async function pickImageRootFolder() {
  if (!("showDirectoryPicker" in window)) {
    imageDirectoryInput.click();
    return;
  }

  try {
    imageRootHandle = await window.showDirectoryPicker({ mode: "read" });
    const files = await indexDirectoryHandle(imageRootHandle);
    setImageFolderIndex(files, imageRootHandle.name || "Image folder", imageRootHandle.name || "");
  } catch (error) {
    if (!error || error.name !== "AbortError") {
      updateImageFolderStatus("Image folder could not be loaded.");
    }
  }
}

function loadImageDirectoryInput(event) {
  const files = Array.from(event.target.files || []);
  const indexed = files.map(file => {
    const sourcePath = normalisePath(file.webkitRelativePath || file.name);
    const relativePath = stripRootFolder(sourcePath);
    const parts = relativePath.split("/").filter(Boolean);
    return {
      name: file.name,
      relativePath,
      sourcePath,
      folderPath: parts.slice(0, -1).join("/"),
      size: file.size,
      lastModified: file.lastModified,
      file
    };
  });
  imageRootHandle = null;
  const rootPath = files[0] && files[0].webkitRelativePath
    ? files[0].webkitRelativePath.split("/")[0]
    : "Loaded folder";
  setImageFolderIndex(indexed, rootPath, rootPath);
  event.target.value = "";
}

function shootFolderCandidates(shoot = {}) {
  return [
    shoot.title,
    `${shoot.date || ""} ${shoot.title || ""}`,
    shoot.id
  ].map(safeFolderName).filter(Boolean);
}

function imageEntriesForShoot(shoot = {}) {
  if (!imageFileIndex.length) return [];

  const candidates = shootFolderCandidates(shoot);
  if (!candidates.length) return [];

  return imageFileIndex
    .filter(item => {
      const folder = safeFolderName(item.folderPath.split("/").pop() || item.folderPath);
      const fullFolder = safeFolderName(item.folderPath);
      return candidates.some(candidate => folder === candidate || fullFolder.includes(candidate));
    })
    .slice(0, 4);
}

async function entryToObjectUrl(entry, trackPreview = true) {
  const file = entry.file || (entry.handle && await entry.handle.getFile());
  if (!file) return "";
  const url = URL.createObjectURL(file);
  if (trackPreview) currentPreviewUrls.push(url);
  return url;
}

function imageSourceUrl(source, trackPreview = true) {
  if (!source) return "";
  if (typeof source === "string") {
    if (source.startsWith("blob:")) return "";
    return source;
  }
  if (!isImageBlob(source)) return "";
  const url = URL.createObjectURL(source);
  if (trackPreview) currentPreviewUrls.push(url);
  return url;
}

function renderPhotoPreviews() {
  revokePreviewUrls();
  photoPreviews.forEach((preview, index) => {
    const photo = currentPhotos[index];
    preview.classList.remove("has-photo");
    preview.style.backgroundImage = "";
    preview.textContent = `Image ${index + 1}`;

    if (!photo) return;

    const src = imageSourceUrl(photo);
    if (!src) return;

    preview.classList.add("has-photo");
    preview.style.backgroundImage = `url("${src}")`;
    preview.textContent = "";
  });
}

function handlePhotoSelected(event, index) {
  const file = event.target.files && event.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;

  revokePhotoUrl(currentPhotos[index]);
  currentPhotos[index] = file;
  currentPhotoRefs[index] = "";
  currentImagesCleared = false;
  renderPhotoPreviews();
}

function backupFileName(defaultName) {
  const customName = prompt("Backup File Name", defaultName);
  if (customName === null) return "";

  const safeName = customName
    .trim()
    .replace(/[<>:"/\\|?*]+/g, "-")
    .replace(/\s+/g, " ");

  if (!safeName) return defaultName;
  return safeName.toLowerCase().endsWith(".json") ? safeName : `${safeName}.json`;
}

function isDesktopApp() {
  return Boolean(window.shootRecorderDesktop &&
    typeof window.shootRecorderDesktop.saveBackup === "function");
}

function isDesktopImageBackupApp() {
  return Boolean(window.shootRecorderDesktop &&
    typeof window.shootRecorderDesktop.saveBackupWithImages === "function");
}

function isExportTestMode() {
  return Boolean(window.shootRecorderDesktop && window.shootRecorderDesktop.exportTestMode);
}

function isAutomatedTestMode() {
  return Boolean(window.shootRecorderDesktop && (
    window.shootRecorderDesktop.exportTestMode ||
    window.shootRecorderDesktop.perfTestCount ||
    window.shootRecorderDesktop.directoryTestResultPath ||
    window.shootRecorderDesktop.importTestResultPath
  ));
}

async function showAppMessage(message, options = {}) {
  if (isAutomatedTestMode()) return;

  if (isDesktopApp() && typeof window.shootRecorderDesktop.showMessage === "function") {
    await window.shootRecorderDesktop.showMessage({
      type: options.type || "info",
      title: options.title || "Shoot Recorder",
      message,
      detail: options.detail || ""
    });
    focusAppWindow();
    return;
  }

  alert(options.detail ? `${message}\n\n${options.detail}` : message);
}

async function confirmImportMode() {
  if (isDesktopApp() && typeof window.shootRecorderDesktop.confirmImportBackup === "function") {
    const mode = await window.shootRecorderDesktop.confirmImportBackup();
    focusAppWindow();
    return mode;
  }

  return confirm(
    "Import Backup?\n\nPress OK To Replace Your Current Saved Shoots.\nPress Cancel To Merge The Backup With Your Current Shoots."
  ) ? "replace" : "merge";
}

async function confirmDeleteShoot(titleText) {
  if (isDesktopApp() && typeof window.shootRecorderDesktop.confirmDeleteShoot === "function") {
    return window.shootRecorderDesktop.confirmDeleteShoot(titleText);
  }

  return confirm(`Delete "${titleText || "Untitled Shoot"}"?`);
}

async function confirmClearData() {
  if (isDesktopApp() && typeof window.shootRecorderDesktop.confirmClearData === "function") {
    return window.shootRecorderDesktop.confirmClearData();
  }

  return confirm("Clear All Data?\n\nThis Will Permanently Erase Every Saved Shoot Entry.");
}

async function selectedPhotos() {
  const photos = [];
  for (const photo of currentPhotos.slice(0, 4)) {
    const storedPhoto = await normalisePhotoForStorage(photo);
    if (storedPhoto) photos.push(storedPhoto);
  }
  return photos;
}

function saveCurrentModelName() {
  if (!activeModelSlot) return;
  currentModelNames[activeModelSlot] = modelName.value.trim();
}

function loadCurrentModelName() {
  activeModelSlot = modelSlot.value;
  modelName.value = activeModelSlot ? currentModelNames[activeModelSlot] || "" : "";
  modelName.disabled = !activeModelSlot;
  modelName.placeholder = activeModelSlot ? "Model Name" : emptyModelNamePlaceholder();
}

function saveCurrentCameraName() {
  if (!activeCameraSlot) return;
  currentCameraNames[activeCameraSlot] = cameraName.value.trim();
}

function loadCurrentCameraName() {
  activeCameraSlot = cameraSlot.value;
  cameraName.value = activeCameraSlot ? currentCameraNames[activeCameraSlot] || "" : "";
  cameraName.disabled = !activeCameraSlot;
  cameraName.placeholder = activeCameraSlot ? "Camera Name" : "Select Camera";
}

function saveCurrentLightingName() {
  if (!activeLightingSlot) return;
  currentLightingNames[activeLightingSlot] = lightingName.value.trim();
}

function loadCurrentLightingName() {
  activeLightingSlot = lightingSlot.value;
  lightingName.value = activeLightingSlot ? currentLightingNames[activeLightingSlot] || "" : "";
  lightingName.disabled = !activeLightingSlot;
  lightingName.placeholder = activeLightingSlot ? "Lighting Name" : "Select Lighting";
}

function modelNameList(shoot) {
  const names = [];
  const seen = new Set();
  const slots = shoot.modelNames || {};

  Object.keys(slots)
    .sort((a, b) => Number(a.replace(/\D+/g, "")) - Number(b.replace(/\D+/g, "")))
    .forEach(slot => {
      const name = String(slots[slot] || "").trim();
      const key = name.toLowerCase();
      if (!name || seen.has(key)) return;
      seen.add(key);
      names.push(name);
    });

  const legacyName = String(shoot.modelName || "").trim();
  if (!names.length && legacyName && !seen.has(legacyName.toLowerCase())) {
    names.unshift(legacyName);
  }

  return names.slice(0, 10);
}

function modelNameDisplay(shoot) {
  const names = modelNameList(shoot);
  return names.length ? names.join(", ") : "Not Recorded";
}

function savedSlotList(slots) {
  const names = [];
  const seen = new Set();

  Object.keys(slots || {})
    .sort((a, b) => {
      const numberA = Number(a.match(/\d+/)?.[0] || 0);
      const numberB = Number(b.match(/\d+/)?.[0] || 0);
      return numberA - numberB;
    })
    .forEach(slot => {
      const value = (slots[slot] || "").trim();
      const key = value.toLowerCase();
      if (value && !seen.has(key)) {
        names.push(value);
        seen.add(key);
      }
    });

  return names;
}

function cameraNameList(shoot) {
  const slots = {
    ...(shoot.cameraNames || {})
  };

  [
    shoot.cameraOne,
    shoot.cameraTwo,
    shoot.cameraThree,
    shoot.cameraFour,
    shoot.cameraFive,
    shoot.cameraSix
  ].forEach((value, index) => {
    const slot = `Camera ${index + 1}`;
    if (value && !slots[slot]) slots[slot] = value;
  });

  return savedSlotList(slots);
}

function lightingNameList(shoot) {
  const slots = {
    ...(shoot.lightingNames || {})
  };

  [
    shoot.lightingOne,
    shoot.lightingTwo,
    shoot.lightingThree,
    shoot.lightingFour,
    shoot.lightingFive,
    shoot.lightingSix
  ].forEach((value, index) => {
    const slot = `Lighting ${index + 1}`;
    if (value && !slots[slot]) slots[slot] = value;
  });

  return savedSlotList(slots);
}

function isCheckedValue(value) {
  return value === true || String(value || "").toLowerCase() === "yes";
}

function yesNo(value) {
  return isCheckedValue(value) ? "Yes" : "No";
}

function paidAmountValue(value) {
  const clean = String(value || "").replace(/^£\s*/, "").trim();
  return clean === "No Payment" || clean === "-" ? "" : clean;
}

function formatPaidAmount(value) {
  const clean = paidAmountValue(value).replace(/,/g, "");
  if (!clean) return "";

  const amount = Number(clean);
  if (!Number.isFinite(amount)) return paidAmountValue(value);

  return amount.toFixed(2);
}

function numericPaidAmount(value) {
  const clean = paidAmountValue(value).replace(/[^\d.]/g, "");
  const [whole = "", ...decimalParts] = clean.split(".");
  const decimal = decimalParts.join("");
  return decimalParts.length ? `${whole}.${decimal}` : whole;
}

function formatPaidAmountInput() {
  if (!paidAmount || paidStatus.value !== "Yes") return;
  paidAmount.value = formatPaidAmount(paidAmount.value);
}

function updatePaidAmountState() {
  if (!paidAmount) return;

  if (paidStatus.value === "Yes") {
    paidAmount.readOnly = false;
    paidAmount.disabled = false;
    paidAmount.placeholder = "Amount";
    if (paidAmount.value === "No Payment" || paidAmount.value === "-") paidAmount.value = "";
  } else {
    paidAmount.value = unpaidAmountText();
    paidAmount.readOnly = true;
    paidAmount.disabled = true;
  }
}

function paidDisplay(shoot) {
  const status = shoot.paidStatus || shoot.paid || "No";
  if (status !== "Yes") return "No Payment";

  const amount = formatPaidAmount(shoot.paidAmount);
  return amount ? `Yes £${amount}` : "Yes";
}

function setLightboxImage(index) {
  if (!imageLightboxImg || !lightboxImages.length) return;
  lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
  const image = lightboxImages[lightboxIndex];
  imageLightboxImg.src = image.src;
  imageLightboxImg.alt = image.alt || "Shoot Photo";
}

function lightboxGroupFromImage(img) {
  const group = img.closest(".record-photos, .photo-grid");
  const images = group
    ? Array.from(group.querySelectorAll("img"))
      .map(item => ({
        src: item.currentSrc || item.src,
        alt: item.alt || "Shoot Photo",
        element: item
      }))
      .filter(item => item.src)
    : [];

  return {
    images,
    index: Math.max(0, images.findIndex(item => item.element === img))
  };
}

function openImageLightbox(src, alt = "Shoot Photo", images = [], index = 0) {
  if (!imageLightbox || !imageLightboxImg || !src) return;
  lightboxImages = images.length ? images : [{ src, alt }];
  lightboxIndex = Math.max(0, index);
  setLightboxImage(lightboxIndex);
  imageLightbox.hidden = false;
  document.body.classList.add("lightbox-open");
}

function openImageLightboxForImage(img) {
  if (!img) return;
  const src = img.currentSrc || img.src;
  const { images, index } = lightboxGroupFromImage(img);
  openImageLightbox(src, img.alt, images, index);
}

function navigateImageLightbox(direction) {
  if (!imageLightbox || imageLightbox.hidden || lightboxImages.length < 2) return;
  setLightboxImage(lightboxIndex + direction);
}

function closeImageLightbox() {
  if (!imageLightbox || !imageLightboxImg) return;
  imageLightbox.hidden = true;
  imageLightboxImg.src = "";
  imageLightboxImg.alt = "";
  lightboxImages = [];
  lightboxIndex = 0;
  document.body.classList.remove("lightbox-open");
}

function saveCurrentSetStyle() {
  if (!activeSetNo) return;
  currentSetStyles[activeSetNo] = styleName.value.trim();
  currentSetTypes[activeSetNo] = shootType.value || "Stills";
}

function loadCurrentSetStyle() {
  activeSetNo = setNo.value;
  styleName.value = activeSetNo ? currentSetStyles[activeSetNo] || "" : "";
  shootType.value = activeSetNo ? currentSetTypes[activeSetNo] || shootType.value || "Stills" : "Stills";
  styleName.disabled = !activeSetNo;
  styleName.placeholder = activeSetNo ? "Fashion, Glamour, Product..." : emptyStyleNamePlaceholder();
}

function hideEditNavigation() {
  [prevShootBtn, nextShootBtn].forEach(button => {
    button.classList.remove("is-visible");
    button.disabled = true;
    button.removeAttribute("data-shoot-id");
  });
}

async function updateEditNavigation() {
  if (!shootId.value) {
    hideEditNavigation();
    return;
  }

  const ids = directoryShootIds.length ? directoryShootIds : (await sortedShoots()).map(shoot => shoot.id);
  const index = ids.findIndex(id => id === shootId.value);
  if (index < 0) {
    hideEditNavigation();
    return;
  }

  const previousId = ids[index - 1];
  const nextId = ids[index + 1];
  prevShootBtn.classList.add("is-visible");
  nextShootBtn.classList.add("is-visible");
  prevShootBtn.disabled = !previousId;
  nextShootBtn.disabled = !nextId;

  if (previousId) {
    prevShootBtn.dataset.shootId = previousId;
  } else {
    prevShootBtn.removeAttribute("data-shoot-id");
  }

  if (nextId) {
    nextShootBtn.dataset.shootId = nextId;
  } else {
    nextShootBtn.removeAttribute("data-shoot-id");
  }
}

async function navigateEdit(button) {
  const targetId = button.dataset.shootId;
  if (!targetId) return;

  if (shootId.value) {
    await saveShoot(await collectCurrentShoot());
  }

  const shoots = await sortedShoots();
  const target = shoots.find(shoot => shoot.id === targetId);
  if (!target) return;

  const shoot = await loadFullShoot(target);
  if (shoot) {
    await fillForm(shoot);
  }
}

function clearForm(options = {}) {
  const shouldShowEntry = options.showEntry !== false;
  const shouldFocus = options.focus !== false;

  form.reset();
  shootId.value = "";
  clearLastFocusedEntryControl();
  shootType.value = "Stills";
  currentSetStyles = {};
  currentSetTypes = {};
  currentModelNames = {};
  currentCameraNames = {};
  currentLightingNames = {};
  activeSetNo = "";
  activeModelSlot = "";
  activeCameraSlot = "";
  activeLightingSlot = "";
  revokePreviewUrls();
  currentPhotos.forEach(revokePhotoUrl);
  currentPhotos = [];
  currentPhotoRefs = [];
  currentImagesCleared = false;
  photoInputs.forEach(input => {
    input.value = "";
  });
  formTitle.textContent = "Shoot Details";
  cameraSlot.value = "";
  lightingSlot.value = "";
  loadCurrentCameraName();
  loadCurrentLightingName();
  shootStatus.value = "Unedited";
  clientDeliveryStatus.value = "Not Delivered";
  contentShare.value = "No";
  paidStatus.value = "No";
  updatePaidAmountState();
  shootNotes.value = "";
  updateShootNotesCount();
  date.value = todayISO();
  updateDateDisplay();
  loadCurrentModelName();
  loadCurrentSetStyle();
  hideEditNavigation();
  renderPhotoPreviews();

  if (shouldShowEntry) {
    setView("entry");
  }

  if (shouldFocus) {
    forceControlFocus(title);
  }
}

async function fillForm(shoot) {
  const storedPhotos = shoot.id ? await getShootPhotos(shoot.id).catch(() => []) : [];
  const referencedPhotos = storedPhotos.length ? [] : await photosFromReferences(shoot);
  const refsForForm = photoReferencesFromShoot(shoot);
  const photosForForm = storedPhotos.length
    ? storedPhotos
    : referencedPhotos.length ? referencedPhotos : refsForForm;

  shootId.value = shoot.id;
  title.value = shoot.title || "";
  date.value = shoot.date || "";
  updateDateDisplay();
  startTime.value = shoot.startTime || shoot.time || "";
  endTime.value = shoot.endTime || "";
  locationField.value = shoot.location || "";
  studio.value = shoot.studio || "";
  imageCount.value = shoot.imageCount || "";
  videoCount.value = shoot.videoCount || "";
  modelRelease.value = yesNo(shoot.modelRelease);
  idPhoto.value = yesNo(shoot.idPhoto);
  client.value = shoot.client || "";
  revokePreviewUrls();
  currentPhotos.forEach(revokePhotoUrl);
  currentPhotos = photosForForm.filter(Boolean).slice(0, 4);
  currentPhotoRefs = refsForForm.slice(0, 4);
  currentImagesCleared = false;
  photoInputs.forEach(input => {
    input.value = "";
  });
  currentModelNames = { ...(shoot.modelNames || {}) };
  if (shoot.modelName && !currentModelNames["Model 1"]) {
    currentModelNames["Model 1"] = shoot.modelName;
  }
  modelSlot.value = Object.keys(currentModelNames).find(slot => currentModelNames[slot]) || "";
  loadCurrentModelName();
  setNo.value = shoot.setNo || shoot.concept || "";
  currentSetStyles = { ...(shoot.setStyles || {}) };
  currentSetTypes = setTypeMapFromShoot(shoot);
  if (setNo.value && shoot.shootType && !currentSetTypes[setNo.value]) {
    currentSetTypes[setNo.value] = shoot.shootType;
  }
  if (setNo.value && shoot.styleName && !currentSetStyles[setNo.value]) {
    currentSetStyles[setNo.value] = shoot.styleName;
  }
  loadCurrentSetStyle();
  currentCameraNames = { ...(shoot.cameraNames || {}) };
  [
    shoot.cameraOne,
    shoot.cameraTwo,
    shoot.cameraThree,
    shoot.cameraFour,
    shoot.cameraFive,
    shoot.cameraSix
  ].forEach((value, index) => {
    const slot = `Camera ${index + 1}`;
    if (value && !currentCameraNames[slot]) currentCameraNames[slot] = value;
  });
  currentLightingNames = { ...(shoot.lightingNames || {}) };
  [
    shoot.lightingOne,
    shoot.lightingTwo,
    shoot.lightingThree,
    shoot.lightingFour,
    shoot.lightingFive,
    shoot.lightingSix
  ].forEach((value, index) => {
    const slot = `Lighting ${index + 1}`;
    if (value && !currentLightingNames[slot]) currentLightingNames[slot] = value;
  });
  cameraSlot.value = Object.keys(currentCameraNames).find(slot => currentCameraNames[slot]) || "";
  lightingSlot.value = Object.keys(currentLightingNames).find(slot => currentLightingNames[slot]) || "";
  loadCurrentCameraName();
  loadCurrentLightingName();
  shootStatus.value = shoot.shootStatus || "Unedited";
  clientDeliveryStatus.value = shoot.clientDeliveryStatus || shoot.clientDelivery || "Not Delivered";
  contentShare.value = shoot.contentShare || "No";
  paidStatus.value = shoot.paidStatus || shoot.paid || "No";
  paidAmount.value = paidAmountValue(shoot.paidAmount);
  updatePaidAmountState();
  shootNotes.value = (shoot.shootNotes || "").slice(0, 500);
  updateShootNotesCount();
  formTitle.textContent = "Edit Shoot";
  renderPhotoPreviews();
  activeDirectoryShootId = shoot.id || activeDirectoryShootId;
  setView("entry", { preserveDirectory: true });
  updateEditNavigation();
}

function shootMatchesSearch(shoot, term) {
  const haystack = [
    shoot.title,
    shoot.date,
    shoot.startTime,
    shoot.endTime,
    shoot.location,
    shoot.studio,
    shoot.imageCount,
    shoot.videoCount,
    shoot.imageFolder,
    yesNo(shoot.modelRelease),
    yesNo(shoot.idPhoto),
    shoot.client,
    ...(modelNameList(shoot)),
    shoot.setNo,
    ...setTypeList(shoot),
    ...setStyleList(shoot),
    shoot.shootStatus,
    shoot.clientDeliveryStatus,
    shoot.contentShare,
    shoot.paidStatus,
    shoot.paidAmount,
    shoot.shootNotes,
    equipmentText(shoot)
  ].join(" ").toLowerCase();

  return haystack.includes(term.toLowerCase());
}

async function sortedShoots() {
  const shoots = await loadShoots();

  return shoots.sort((a, b) => {
    const dateA = `${a.date || ""} ${a.startTime || a.time || ""}`;
    const dateB = `${b.date || ""} ${b.startTime || b.time || ""}`;
    return dateB.localeCompare(dateA);
  });
}

async function renderRecordPhotos(container, shoot, token) {
  container.innerHTML = "";

  const appendDirectPhoto = (reference, index) => {
    const sources = directPhotoSourceCandidates(reference, shoot);
    if (!sources.length) return false;
    const img = document.createElement("img");
    let sourceIndex = 0;
    img.src = sources[sourceIndex];
    img.alt = `${shoot.title || "Shoot"} image ${index + 1}`;
    img.tabIndex = 0;
    img.addEventListener("error", () => {
      sourceIndex += 1;
      if (sourceIndex < sources.length) {
        img.src = sources[sourceIndex];
      }
    });
    img.addEventListener("click", () => openImageLightboxForImage(img));
    img.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openImageLightboxForImage(img);
      }
    });
    container.appendChild(img);
    return true;
  };

  const savedPhotos = await getShootPhotos(shoot.id);
  if (token !== renderToken || !registerPanel.classList.contains("active")) return;

  if (savedPhotos.length) {
    savedPhotos.slice(0, 4).forEach((photo, index) => {
      const src = imageSourceUrl(photo, false);
      if (!src) return;
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${shoot.title || "Shoot"} image ${index + 1}`;
      img.tabIndex = 0;
      img.addEventListener("click", () => openImageLightboxForImage(img));
      img.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openImageLightboxForImage(img);
        }
      });
      container.appendChild(img);
    });
    if (!container.children.length) {
      container.textContent = "No Images Loaded";
    }
    return;
  }

  if (!imageFileIndex.length) {
    const refs = photoReferencesFromShoot(shoot);
    refs.slice(0, 4).forEach(appendDirectPhoto);
    if (!container.children.length) {
      container.textContent = "No Images Loaded";
    }
    return;
  }

  const entries = imageEntriesForReferences(shoot).length
    ? imageEntriesForReferences(shoot)
    : imageEntriesForShoot(shoot);
  if (!entries.length) {
    photoReferencesFromShoot(shoot).slice(0, 4).forEach(appendDirectPhoto);
    if (!container.children.length) {
      container.textContent = "No Images Loaded";
    }
    return;
  }

  for (const [index, entry] of entries.entries()) {
    if (token !== renderToken || !registerPanel.classList.contains("active")) return;
    try {
      const img = document.createElement("img");
      const src = await entryToObjectUrl(entry, false);
      img.src = src;
      img.alt = `${shoot.title || "Shoot"} image ${index + 1}`;
      img.tabIndex = 0;
      img.addEventListener("click", () => openImageLightboxForImage(img));
      img.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openImageLightboxForImage(img);
        }
      });
      container.appendChild(img);
    } catch {
      if (!container.textContent) container.textContent = "Images Could Not Load";
    }
  }
}

function directoryCardForShoot(id) {
  if (!id) return null;
  return Array.from(shootListEl.querySelectorAll("[data-shoot-id]"))
    .find(card => card.dataset.shootId === id) || null;
}

async function scrollToDirectoryShoot(id, options = {}) {
  if (!id) return false;

  for (let attempt = 0; attempt < 6; attempt += 1) {
    await nextFrame();
    const card = directoryCardForShoot(id);
    if (card) {
      card.scrollIntoView({
        behavior: options.behavior || "auto",
        block: options.block || "center"
      });
      return true;
    }
  }

  return false;
}

async function renderShoots(options = {}) {
  const token = ++renderToken;
  if (!registerPanel.classList.contains("active")) return;
  registerHasRendered = true;
  setDirectoryLoading(true);
  await nextFrame();

  try {
    if (token !== renderToken || !registerPanel.classList.contains("active")) return;
    const term = search.value.trim();
    const shoots = await sortedShoots();
    if (token !== renderToken || !registerPanel.classList.contains("active")) return;

    const filtered = term
      ? shoots.filter(shoot => shootMatchesSearch(shoot, term))
      : shoots;
    if (token !== renderToken || !registerPanel.classList.contains("active")) return;
    directoryShootIds = filtered.map(shoot => shoot.id);

    if (options.focusShootId) {
      const focusIndex = directoryShootIds.findIndex(id => id === options.focusShootId);
      if (focusIndex >= 0 && focusIndex >= visibleShootCount) {
        visibleShootCount = Math.ceil((focusIndex + 1) / SHOOT_RENDER_BATCH) * SHOOT_RENDER_BATCH;
      }
    }

    if (!filtered.length) {
      shootListEl.className = "shoot-register empty";
      shootListEl.innerHTML = "<p>No Matching Photoshoots Found.</p>";
      return;
    }

    shootListEl.className = "shoot-register";
    shootListEl.innerHTML = "";

    const template = document.getElementById("shootCardTemplate");
    const visibleShoots = filtered.slice(0, visibleShootCount);

    visibleShoots.forEach(shoot => {
      const node = template.content.cloneNode(true);
      const recordNode = node.querySelector(".shoot-record");
      if (recordNode) recordNode.dataset.shootId = shoot.id;
      node.querySelector(".record-date").textContent = displayDate(shoot.date);
      node.querySelector(".record-start-time").textContent = shoot.startTime || shoot.time || "No Time";
      node.querySelector(".record-end-time").textContent = shoot.endTime || "No Time";
      node.querySelector(".record-title").textContent = shoot.title || "Untitled Shoot";
      node.querySelector(".record-image-count").textContent = shoot.imageCount || "0";
      node.querySelector(".record-video-count").textContent = shoot.videoCount || "0";
      node.querySelector(".record-model-release").textContent = yesNo(shoot.modelRelease);
      node.querySelector(".record-id-photo").textContent = yesNo(shoot.idPhoto);
      node.querySelector(".record-client").textContent = shoot.client || "Not Recorded";
      node.querySelector(".record-model").textContent = modelNameDisplay(shoot);
      node.querySelector(".record-shoot-type").textContent = shootTypeDisplay(shoot);
      node.querySelector(".record-location").textContent = shoot.location || "Not Recorded";
      node.querySelector(".record-studio").textContent = shoot.studio || "Not Recorded";
      node.querySelector(".record-set-no").textContent = String(setStyleCount(shoot));
      node.querySelector(".record-shoot-status").textContent = shoot.shootStatus || "Unedited";
      node.querySelector(".record-client-delivery").textContent = shoot.clientDeliveryStatus || shoot.clientDelivery || "Not Delivered";
      node.querySelector(".record-content-share").textContent = shoot.contentShare || "No";
      node.querySelector(".record-paid-status").textContent = paidDisplay(shoot);
      const styleEl = node.querySelector(".record-style");
      const stylesForShoot = setStyleList(shoot);
      renderEquipmentText(node.querySelector(".record-cameras"), directoryCameraItems(shoot), "No Cameras Recorded");
      renderEquipmentText(node.querySelector(".record-lighting"), directoryLightingItems(shoot), "No Lighting Recorded");

      const photosEl = node.querySelector(".record-photos");
      photosEl.textContent = imageFileIndex.length ? "Loading Folder Images..." : "Pick Image Folder";

      node.querySelector(".edit-btn").addEventListener("click", async () => {
        activeDirectoryShootId = shoot.id;
        await fillForm(await loadFullShoot(shoot));
      });

      node.querySelector(".delete-btn").addEventListener("click", async () => {
        const ok = await confirmDeleteShoot(shoot.title || "Untitled Shoot");
        if (!ok) return;

        await deleteShoot(shoot.id);
        if (shootId.value === shoot.id) clearForm({ focus: false, showEntry: false });
        await renderShoots();
      });

      shootListEl.appendChild(node);
      fitStyleSummary(styleEl, stylesForShoot);
      renderRecordPhotos(photosEl, shoot, token);
    });

    if (visibleShootCount < filtered.length) {
      const moreButton = document.createElement("button");
      moreButton.className = "secondary load-more-btn";
      moreButton.type = "button";
      moreButton.textContent = `Show More Shoots (${filtered.length - visibleShootCount} Remaining)`;
      moreButton.addEventListener("click", async () => {
        const firstNewShoot = filtered[visibleShootCount];
        visibleShootCount += SHOOT_RENDER_BATCH;
        await renderShoots({
          focusShootId: firstNewShoot && firstNewShoot.id,
          focusBlock: "start"
        });
      });
      shootListEl.appendChild(moreButton);
    }

    if (options.focusShootId) {
      await scrollToDirectoryShoot(options.focusShootId, {
        block: options.focusBlock || "center",
        behavior: options.focusBehavior || "auto"
      });
    }
  } finally {
    if (token === renderToken) {
      setDirectoryLoading(false);
    }
  }
}

async function exportBackup() {
  const shoots = await Promise.all((await loadFullShoots()).map(currentBackupShoot));

  if (!shoots.length) {
    await showAppMessage("There Are No Saved Shoots To Export Yet.");
    return;
  }

  const backup = {
    app: "Shoot Recorder",
    version: 25,
    imageFolderBackup: false,
    imageStorage: "embedded-base64",
    imageFolders: imageRootInfo(),
    imageFolder: imageRootInfo().path.replace(/\//g, "\\"),
    imageRootFolder: imageRootInfo().path,
    imageRootName: imageRootInfo().label,
    exportedAt: new Date().toISOString(),
    shoots
  };

  const content = JSON.stringify(backup, null, 2);
  const blob = new Blob([content], {
    type: "application/json"
  });

  const stamp = new Date().toISOString().slice(0, 10);
  const defaultFileName = `photoshoot-recorder-backup-${stamp}.json`;
  const fileName = isDesktopApp() ? defaultFileName : backupFileName(defaultFileName);
  if (!fileName) return;

  if (isDesktopApp()) {
    try {
      const result = isDesktopImageBackupApp()
        ? await window.shootRecorderDesktop.saveBackupWithImages({
            defaultName: fileName,
            backup
          })
        : await window.shootRecorderDesktop.saveBackup({
            defaultName: fileName,
            content
          });

      if (result && result.saved) {
        if (isExportTestMode()) {
          document.title = "EXPORT_TEST_SUCCESS";
        } else {
          await showAppMessage("Backup Saved Successfully.");
        }
      }
      return;
    } catch (error) {
      const message = error && error.message ? error.message : "Unknown Error";
      if (isExportTestMode()) {
        document.title = `EXPORT_TEST_FAILED: ${message}`;
      } else {
        await showAppMessage("Backup Could Not Be Saved.", {
          type: "error",
          detail: message
        });
      }
      return;
    }
  }

  if ("showSaveFilePicker" in window) {
    try {
      const fileHandle = await window.showSaveFilePicker({
        suggestedName: fileName,
        types: [{
          description: "Shoot Recorder Backup",
          accept: { "application/json": [".json"] }
        }]
      });
      const writable = await fileHandle.createWritable();

      await writable.write(blob);
      await writable.close();
      await showAppMessage("Backup Saved Successfully.");
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }

  if ("showDirectoryPicker" in window) {
    try {
      const directoryHandle = await window.showDirectoryPicker({
        mode: "readwrite"
      });
      const fileHandle = await directoryHandle.getFileHandle(fileName, {
        create: true
      });
      const writable = await fileHandle.createWritable();

      await writable.write(blob);
      await writable.close();
      await showAppMessage("Backup Saved Successfully.");
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function embeddedPhotosFromShoot(shoot = {}) {
  const photos = [];

  for (const photo of (Array.isArray(shoot.photos) ? shoot.photos : []).slice(0, 4)) {
    const dataUrl = await compressImageForJson(photo);
    if (dataUrl) photos.push(dataUrl);
  }

  return photos;
}

async function currentBackupShoot(shoot) {
  const modelNames = currentSlotMap(shoot.modelNames, "Model", [shoot.modelName]);
  const setStyles = { ...(shoot.setStyles || {}) };
  const setTypes = setTypeMapFromShoot(shoot);
  const styleFallbackKey = shoot.setNo || shoot.concept || "Shoot Set 1";
  const shootRoot = imageRootValueFromShoot(shoot);
  const rootInfo = shootRoot
    ? {
        shootImages: shootRoot,
        label: shoot.imageRootName || shootRoot,
        path: shootRoot
      }
    : imageRootInfo();
  const photoRefs = photoReferencesFromShoot(shoot).map(ref => rootRelativePhotoReference(ref, rootInfo));
  const imageLocations = photoLocationsFromReferences(photoRefs, rootInfo);
  const embeddedPhotos = await embeddedPhotosFromShoot(shoot);

  if (!Object.values(setStyles).some(value => String(value || "").trim()) && shoot.styleName) {
    setStyles[styleFallbackKey] = shoot.styleName;
  }

  return {
    id: shoot.id || uid(),
    title: shoot.title || "",
    date: shoot.date || "",
    startTime: shoot.startTime || shoot.time || "",
    endTime: shoot.endTime || "",
    location: shoot.location || "",
    studio: shoot.studio || "",
    imageCount: shoot.imageCount || "",
    videoCount: shoot.videoCount || "",
    modelRelease: yesNo(shoot.modelRelease),
    idPhoto: yesNo(shoot.idPhoto),
    client: shoot.client || "",
    modelNames,
    setNo: shoot.setNo || shoot.concept || "",
    shootType: shoot.shootType || setTypes[shoot.setNo || shoot.concept] || "Stills",
    setTypes,
    setStyles,
    cameraNames: currentSlotMap(shoot.cameraNames, "Camera", [
      shoot.cameraOne,
      shoot.cameraTwo,
      shoot.cameraThree,
      shoot.cameraFour,
      shoot.cameraFive,
      shoot.cameraSix
    ]),
    lightingNames: currentSlotMap(shoot.lightingNames, "Lighting", [
      shoot.lightingOne,
      shoot.lightingTwo,
      shoot.lightingThree,
      shoot.lightingFour,
      shoot.lightingFive,
      shoot.lightingSix
    ]),
    shootStatus: shoot.shootStatus || "",
    clientDeliveryStatus: shoot.clientDeliveryStatus || shoot.clientDelivery || "",
    contentShare: shoot.contentShare || "",
    paidStatus: shoot.paidStatus || shoot.paid || "",
    paidAmount: formatPaidAmount(shoot.paidAmount),
    shootNotes: shoot.shootNotes || "",
    imageFolder: rootInfo.path,
    imageRootFolder: rootInfo.path,
    imageRootName: rootInfo.label,
    imageFolders: rootInfo,
    imageLocations: embeddedPhotos.length ? [] : imageLocations,
    photos: embeddedPhotos.length ? embeddedPhotos : photoRefs,
    photoRefs: embeddedPhotos.length ? [] : photoRefs,
    updatedAt: shoot.updatedAt || ""
  };
}

function currentSlotMap(slots, prefix, fallbackValues = []) {
  const output = { ...(slots || {}) };

  fallbackValues.forEach((value, index) => {
    const slot = `${prefix} ${index + 1}`;
    if (value && !output[slot]) output[slot] = value;
  });

  return output;
}

function isExternalPhotoReference(value) {
  const text = String(value || "");
  return text && !text.startsWith("data:" + "image/");
}

function isCurrentBackupFormat(parsed) {
  return Boolean(parsed &&
    parsed.app === "Shoot Recorder" &&
    Array.isArray(parsed.shoots));
}

function normaliseImportedShoot(shoot, importImageFolder = "") {
  const nextShoot = { ...shoot };

  if (!nextShoot.id) nextShoot.id = uid();
  if (!nextShoot.startTime && nextShoot.time) nextShoot.startTime = nextShoot.time;
  if (!nextShoot.setNo && nextShoot.concept) nextShoot.setNo = nextShoot.concept;
  if (!nextShoot.shootType) nextShoot.shootType = "Stills";
  nextShoot.setTypes = setTypeMapFromShoot(nextShoot);
  if (!nextShoot.clientDeliveryStatus && nextShoot.clientDelivery) {
    nextShoot.clientDeliveryStatus = nextShoot.clientDelivery;
  }
  if (!nextShoot.paidStatus && nextShoot.paid) nextShoot.paidStatus = nextShoot.paid;

  nextShoot.modelNames = currentSlotMap(nextShoot.modelNames, "Model", [nextShoot.modelName]);
  nextShoot.setStyles = { ...(nextShoot.setStyles || {}) };
  if (nextShoot.styleName && !Object.values(nextShoot.setStyles).some(value => String(value || "").trim())) {
    nextShoot.setStyles[nextShoot.setNo || "Shoot Set 1"] = nextShoot.styleName;
  }
  nextShoot.cameraNames = currentSlotMap(nextShoot.cameraNames, "Camera", [
    nextShoot.cameraOne,
    nextShoot.cameraTwo,
    nextShoot.cameraThree,
    nextShoot.cameraFour,
    nextShoot.cameraFive,
    nextShoot.cameraSix
  ]);
  nextShoot.lightingNames = currentSlotMap(nextShoot.lightingNames, "Lighting", [
    nextShoot.lightingOne,
    nextShoot.lightingTwo,
    nextShoot.lightingThree,
    nextShoot.lightingFour,
    nextShoot.lightingFive,
    nextShoot.lightingSix
  ]);
  const folders = nextShoot.imageFolders || {};
  const explicitShootRoot = normalisePath(
    nextShoot.imageRootFolder ||
    nextShoot.imageRootPath ||
    nextShoot.imageFolder ||
    folders.shootImages ||
    folders.shoots ||
    folders.images ||
    ""
  );
  const shootRoot = importImageFolder && (!explicitShootRoot || explicitShootRoot === "Images")
    ? importImageFolder
    : explicitShootRoot || imageRootValueFromShoot(nextShoot);
  if (importImageFolder && (!explicitShootRoot || explicitShootRoot === "Images")) {
    nextShoot.imageFolder = importImageFolder;
    nextShoot.imageRootFolder = importImageFolder;
    nextShoot.imageRootName = importImageFolder.split("/").pop();
    nextShoot.imageFolders = {
      shootImages: importImageFolder,
      label: nextShoot.imageRootName,
      path: importImageFolder
    };
  }
  const embeddedPhotos = Array.isArray(nextShoot.photos)
    ? nextShoot.photos.filter(isDataImage).slice(0, 4)
    : [];
  nextShoot.photoRefs = embeddedPhotos.length
    ? []
    : photoReferencesFromShoot(nextShoot).map(ref => relocatePhotoReference(ref, shootRoot));
  if (shootRoot && nextShoot.photoRefs.length) {
    nextShoot.imageLocations = photoLocationsFromReferences(nextShoot.photoRefs, {
      path: shootRoot,
      shootImages: shootRoot,
      label: nextShoot.imageRootName || shootRoot
    });
  } else if (embeddedPhotos.length) {
    nextShoot.imageLocations = [];
  }
  nextShoot.photos = embeddedPhotos;
  nextShoot.photoCount = Math.max(embeddedPhotos.length, nextShoot.photoRefs.length);

  return nextShoot;
}

function backupUsesExternalPhotoFiles(parsed) {
  return Boolean(parsed && parsed.imageFolderBackup === true && parsed.imageStorage === "external-folder");
}

async function restoreExternalBackupPhotos(shoots, backupFilePath) {
  if (!backupFilePath || !window.shootRecorderDesktop ||
      typeof window.shootRecorderDesktop.readBackupImage !== "function") {
    throw new Error("This backup format needs its matching Images folder and must be imported in the desktop app.");
  }

  const restored = [];

  for (const shoot of shoots) {
    const nextShoot = { ...shoot };
    const photos = Array.isArray(shoot.photos) ? shoot.photos : [];
    const restoredPhotos = [];

    for (const photo of photos) {
      if (!isExternalPhotoReference(photo)) {
        throw new Error("This backup contains old embedded image data. Export it again from the current version first.");
      }

      restoredPhotos.push(await window.shootRecorderDesktop.readBackupImage({
        backupFilePath,
        relativePath: photo
      }));
    }

    nextShoot.photos = restoredPhotos;
    restored.push(nextShoot);
  }

  return restored;
}

async function importBackupText(rawText, backupFilePath = "") {
  try {
    const parsed = JSON.parse(String(rawText || "").replace(/^\uFEFF/, ""));

    if (!isCurrentBackupFormat(parsed)) {
      await showAppMessage("That File Is Not A Shoot Recorder Backup.", {
        type: "error",
        detail: "Choose a JSON backup that contains a shoots list."
      });
      return false;
    }

    const importedImageFolder = backupImageFolderFromFileName(backupFilePath);
    if (importedImageFolder && (!parsed.imageRootFolder || parsed.imageRootFolder === "Images")) {
      parsed.imageFolder = importedImageFolder;
      parsed.imageRootFolder = importedImageFolder;
      parsed.imageRootName = importedImageFolder.split("/").pop();
      parsed.imageFolders = {
        shootImages: importedImageFolder,
        label: parsed.imageRootName,
        path: importedImageFolder
      };
    }

    applyImageRootInfo(parsed);

    let importedShoots = parsed.shoots.map(shoot => normaliseImportedShoot(shoot, importedImageFolder));
    if (backupUsesExternalPhotoFiles(parsed) &&
        backupFilePath &&
        window.shootRecorderDesktop &&
        typeof window.shootRecorderDesktop.readBackupImage === "function") {
      importedShoots = await restoreExternalBackupPhotos(importedShoots, backupFilePath);
    }

    const mode = await confirmImportMode();
    if (mode === "cancel") return false;

    if (mode === "replace") {
      await replaceShoots(importedShoots);
    } else {
      const currentShoots = await loadFullShoots();
      const merged = [...currentShoots];
      importedShoots.forEach(item => {
        if (!item.id) item.id = uid();
        const existingIndex = merged.findIndex(existing => existing.id === item.id);
        if (existingIndex >= 0) {
          merged[existingIndex] = item;
        } else {
          merged.push(item);
        }
      });
      await replaceShoots(merged);
    }

    await seedDynamicDropdownsFromShoots();
    clearForm({ focus: false, showEntry: false });
    setView("register");
    await renderShoots();
    await showAppMessage("Backup Imported Successfully.");
    focusAppWindow();
    return true;
  } catch (error) {
    await showAppMessage("The Backup File Could Not Be Read.", {
      type: "error",
      detail: error && error.message ? error.message : ""
    });
    return false;
  }
}

async function importBackup() {
  if (isDesktopApp() && typeof window.shootRecorderDesktop.openBackupFile === "function") {
    try {
      const result = await window.shootRecorderDesktop.openBackupFile();
      focusAppWindow();

      if (!result || result.canceled) return;
      return importBackupText(result.content, result.filePath);
    } catch (error) {
      await showAppMessage("The Backup File Could Not Be Opened.", {
        type: "error",
        detail: error && error.message ? error.message : ""
      });
      return false;
    }
    return false;
  }

  importFile.click();
  return false;
}

function importBackupFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = async () => {
    await importBackupText(reader.result, file.name);
    importFile.value = "";
  };

  reader.onerror = async () => {
    await showAppMessage("The Backup File Could Not Be Opened.", { type: "error" });
    importFile.value = "";
  };

  reader.readAsText(file);
}

async function clearAllData() {
  const ok = await confirmClearData();
  if (!ok) return;

  await replaceShoots([]);
  clearDynamicDropdownValues();
  clearForm({ focus: false, showEntry: false });
  setView("register");
  await renderShoots();
}

function normaliseTimeInput(value) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

function formatTimeInputValue(value) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 4);
  if (!digits) return "";

  const padded = digits.padEnd(4, "0");
  const hours = Math.min(Number(padded.slice(0, 2)) || 0, 23);
  const minutes = Math.min(Number(padded.slice(2, 4)) || 0, 59);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function handleTimeTyping(event) {
  const formatted = normaliseTimeInput(event.target.value);
  event.target.value = formatted;
}

function handleTimeBlur(event) {
  event.target.value = formatTimeInputValue(event.target.value);
}

async function collectCurrentShoot() {
  saveCurrentModelName();
  saveCurrentSetStyle();
  saveCurrentCameraName();
  saveCurrentLightingName();
  formatPaidAmountInput();

  const id = shootId.value || uid();

  return {
    id,
    title: title.value.trim(),
    date: date.value,
    startTime: startTime.value,
    endTime: endTime.value,
    location: locationField.value.trim(),
    studio: studio.value.trim(),
    imageCount: imageCount.value,
    videoCount: videoCount.value,
    modelRelease: modelRelease.value,
    idPhoto: idPhoto.value,
    client: client.value.trim(),
    modelNames: { ...currentModelNames },
    setNo: setNo.value,
    shootType: shootType.value,
    setTypes: { ...currentSetTypes },
    setStyles: { ...currentSetStyles },
    cameraNames: { ...currentCameraNames },
    lightingNames: { ...currentLightingNames },
    shootStatus: shootStatus.value,
    clientDeliveryStatus: clientDeliveryStatus.value,
    contentShare: contentShare.value,
    paidStatus: paidStatus.value,
    paidAmount: paidStatus.value === "Yes" ? formatPaidAmount(paidAmount.value) : "",
    shootNotes: shootNotes.value.trim().slice(0, 500),
    photoRefs: currentPhotoRefs.map(normalisePhotoReference).filter(Boolean).slice(0, 4),
    photos: await selectedPhotos(),
    clearExistingPhotos: currentImagesCleared,
    updatedAt: new Date().toISOString()
  };
}

form.addEventListener("keydown", handleFormEnterKey);
pressHighlightButtons.forEach(attachPressHighlight);
form.addEventListener("focusin", event => {
  const control = event.target.closest("input:not([type='hidden']):not([type='file']), textarea, select");
  if (control && form.contains(control)) {
    setLastFocusedEntryControl(control);
  }
});
form.addEventListener("submit", async event => {
  event.preventDefault();
  const shoot = await collectCurrentShoot();
  await saveShoot(shoot);
  const returnShootId = shoot.id || activeDirectoryShootId;
  clearForm({ focus: false, showEntry: false });
  setView("register");
  await renderShoots({
    focusShootId: returnShootId,
    focusBlock: "center"
  });
});

search.addEventListener("input", () => {
  if (!registerPanel.classList.contains("active")) return;
  visibleShootCount = SHOOT_RENDER_BATCH;
  setDirectoryLoading(true);
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderShoots, 180);
});
exportBtn.addEventListener("click", exportBackup);
importBtn.addEventListener("click", importBackup);
importFile.addEventListener("change", importBackupFile);
dateDisplay.addEventListener("click", openDatePicker);
datePickerDayPrev.addEventListener("click", () => changeDatePickerPart("day", -1));
datePickerDayNext.addEventListener("click", () => changeDatePickerPart("day", 1));
datePickerMonthPrev.addEventListener("click", () => changeDatePickerPart("month", -1));
datePickerMonthNext.addEventListener("click", () => changeDatePickerPart("month", 1));
datePickerYearPrev.addEventListener("click", () => changeDatePickerPart("year", -1));
datePickerYearNext.addEventListener("click", () => changeDatePickerPart("year", 1));
datePickerCancel.addEventListener("click", closeDatePicker);
datePickerApply.addEventListener("click", applyDatePickerValue);
datePickerModal.addEventListener("click", event => {
  if (event.target === datePickerModal) closeDatePicker();
});
[startTime, endTime].forEach(input => {
  input.addEventListener("input", handleTimeTyping);
  input.addEventListener("blur", handleTimeBlur);
});
shootNotes.addEventListener("input", updateShootNotesCount);
paidStatus.addEventListener("change", updatePaidAmountState);
paidAmount.addEventListener("input", () => {
  paidAmount.value = numericPaidAmount(paidAmount.value);
});
paidAmount.addEventListener("blur", formatPaidAmountInput);
paidAmount.addEventListener("change", formatPaidAmountInput);
imageLightboxClose.addEventListener("click", closeImageLightbox);
imageLightbox.addEventListener("click", event => {
  if (event.target === imageLightbox) closeImageLightbox();
});
imageLightbox.addEventListener("touchstart", event => {
  const touch = event.changedTouches && event.changedTouches[0];
  if (!touch) return;
  lightboxTouchStartX = touch.clientX;
  lightboxTouchStartY = touch.clientY;
}, { passive: true });
imageLightbox.addEventListener("touchend", event => {
  const touch = event.changedTouches && event.changedTouches[0];
  if (!touch) return;

  const deltaX = touch.clientX - lightboxTouchStartX;
  const deltaY = touch.clientY - lightboxTouchStartY;
  if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY) * 1.4) return;

  navigateImageLightbox(deltaX < 0 ? 1 : -1);
}, { passive: true });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && isDatePickerOpen()) {
    closeDatePicker();
    return;
  }

  if (imageLightbox && !imageLightbox.hidden) {
    if (event.key === "Escape") {
      closeImageLightbox();
    } else if (event.key === "ArrowLeft") {
      navigateImageLightbox(-1);
    } else if (event.key === "ArrowRight") {
      navigateImageLightbox(1);
    }
  }
});
prevShootBtn.addEventListener("click", () => navigateEdit(prevShootBtn));
nextShootBtn.addEventListener("click", () => navigateEdit(nextShootBtn));
modelSlot.addEventListener("change", () => {
  saveCurrentModelName();
  loadCurrentModelName();
});
cameraSlot.addEventListener("change", () => {
  saveCurrentCameraName();
  loadCurrentCameraName();
});
lightingSlot.addEventListener("change", () => {
  saveCurrentLightingName();
  loadCurrentLightingName();
});
setNo.addEventListener("change", () => {
  saveCurrentSetStyle();
  loadCurrentSetStyle();
});
shootType.addEventListener("change", saveCurrentSetStyle);
clearFormBtn.addEventListener("click", () => {
  clearFormBtn.classList.add("clear-highlight");
  setTimeout(() => clearFormBtn.classList.remove("clear-highlight"), 180);
  clearForm();
});
clearAllDataBtn.addEventListener("click", clearAllData);
newShootBtn.addEventListener("click", clearCurrentEntryControl);
topSaveShootBtn.addEventListener("click", () => form.requestSubmit());
topClearFormBtn.addEventListener("click", () => clearForm());
databaseTab.addEventListener("click", async () => {
  if (!(await confirmDiscardActiveEntry())) return;
  setView("database");
});
clearImagesBtn.addEventListener("click", clearCurrentImages);
topClearImagesBtn.addEventListener("click", clearCurrentImages);
pickImageRootBtn.addEventListener("click", pickImageRootFolder);
imageDirectoryInput.addEventListener("change", loadImageDirectoryInput);
photoInputs.forEach((input, index) => {
  input.addEventListener("change", event => handlePhotoSelected(event, index));
});
registerTab.addEventListener("click", async () => {
  if (!(await confirmDiscardActiveEntry())) return;
  visibleShootCount = SHOOT_RENDER_BATCH;
  setView("register");
  renderShoots();
});


async function init() {
  scheduleAppHeightUpdates();
  installInputFocusFix();
  loadDynamicDropdownValues();
  renderAllDynamicDropdowns();
  installDynamicDropdowns();
  date.value = todayISO();
  updateDateDisplay();
  updatePaidAmountState();
  loadCurrentSetStyle();
  updateResponsiveFieldText();
  renderPhotoPreviews();
  await migrateLegacyShoots();
  await migratePhotosToPhotoStore();
  await seedDynamicDropdownsFromShoots();

  if (new URLSearchParams(window.location.search).has("srImageEditSelfTest")) {
    await runImageEditSelfTest();
    return;
  }

  unloadShootDirectory();

  if (isDesktopApp() && window.shootRecorderDesktop.perfTestCount) {
    const count = window.shootRecorderDesktop.perfTestCount;
    const shoots = Array.from({ length: count }, (_item, index) => ({
      id: `perf-${index}`,
      title: `Perf Shoot ${index + 1}`,
      date: "2026-05-03",
      startTime: "09:00",
      endTime: "10:00",
      location: "Perf Studio",
      imageCount: "0",
      videoCount: "0",
      client: "Perf Client",
      modelNames: { "Model 1": "Perf Model One", "Model 2": "Perf Model Two" },
      setNo: "Shoot Set 1",
      setStyles: { "Shoot Set 1": "Perf Style" },
      cameraNames: { "Camera 1": "Perf Camera" },
      lightingNames: { "Lighting 1": "Perf Light" },
      photos: [],
      updatedAt: new Date().toISOString()
    }));

    await replaceShoots(shoots);
    const start = performance.now();
    setView("register");
    await renderShoots();
    const elapsedMs = Math.round(performance.now() - start);

    await window.shootRecorderDesktop.writeTestResult({
      filePath: window.shootRecorderDesktop.perfTestResultPath,
      content: JSON.stringify({ count, elapsedMs }, null, 2)
    });
    setTimeout(() => window.close(), 250);
    return;
  }

  if (isDesktopApp() && window.shootRecorderDesktop.directoryTestResultPath) {
    await replaceShoots([{
      id: "directory-test",
      title: "Directory Test",
      date: todayISO(),
      startTime: "09:00",
      endTime: "10:00",
      location: "Test Studio",
      imageCount: "0",
      videoCount: "0",
      client: "Test Client",
      modelNames: { "Model 1": "Test Model One", "Model 2": "Test Model Two" },
      setNo: "Shoot Set 1",
      setStyles: { "Shoot Set 1": "Test Style" },
      cameraNames: { "Camera 1": "Test Camera" },
      lightingNames: { "Lighting 1": "Test Light" },
      photos: [],
      updatedAt: new Date().toISOString()
    }]);
    setView("register");
    await renderShoots();

    await window.shootRecorderDesktop.writeTestResult({
      filePath: window.shootRecorderDesktop.directoryTestResultPath,
      content: JSON.stringify({
        active: registerPanel.classList.contains("active"),
        hasRecord: Boolean(shootListEl.querySelector(".shoot-record")),
        text: shootListEl.textContent
      }, null, 2)
    });
    setTimeout(() => window.close(), 250);
    return;
  }

  if (isDesktopApp() && window.shootRecorderDesktop.importTestResultPath) {
    const imported = await importBackup();
    const shoots = await loadFullShoots();
    const directoryActive = registerPanel.classList.contains("active");
    const directoryHasRecord = Boolean(shootListEl.querySelector(".shoot-record"));

    setView("entry");
    title.value = "";
    forceControlFocus(title);
    await nextFrame();

    if (typeof window.shootRecorderDesktop.sendTextInput === "function") {
      await window.shootRecorderDesktop.sendTextInput("Focus Test");
      await nextFrame();
    }

    await window.shootRecorderDesktop.writeTestResult({
      filePath: window.shootRecorderDesktop.importTestResultPath,
      content: JSON.stringify({
        imported,
        count: shoots.length,
        hasImportTest: shoots.some(shoot => shoot.id === "import-test" || String(shoot.id || "").startsWith("import-test-")),
        active: directoryActive,
        hasRecord: directoryHasRecord,
        activeElementId: document.activeElement && document.activeElement.id,
        focusText: title.value,
        focusTyped: title.value === "Focus Test"
      }, null, 2)
    });
    setTimeout(() => window.close(), 250);
    return;
  }

  if (isExportTestMode()) {
    await saveShoot({
      id: "export-test",
      title: "Export Test",
      date: todayISO(),
      startTime: "09:00",
      endTime: "10:00",
      location: "Test Studio",
      imageCount: "1",
      videoCount: "0",
      client: "Test Client",
      modelNames: { "Model 1": "Test Model One", "Model 2": "Test Model Two" },
      setNo: "Shoot Set 1",
      setStyles: { "Shoot Set 1": "Test Style" },
      cameraNames: { "Camera 1": "Test Camera" },
      lightingNames: { "Lighting 1": "Test Light" },
      photos: [],
      updatedAt: new Date().toISOString()
    });
    await exportBackup();
    setTimeout(() => window.close(), 250);
  }

  forceControlFocus(title);
}

window.addEventListener("load", scheduleAppHeightUpdates);
window.addEventListener("pageshow", scheduleAppHeightUpdates);
window.addEventListener("resize", () => {
  updateAppHeight();
  updateResponsiveFieldText();
});
window.addEventListener("orientationchange", () => {
  scheduleAppHeightUpdates();
  setTimeout(updateResponsiveFieldText, 80);
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) scheduleAppHeightUpdates();
});

function preventPinchZoom(event) {
  event.preventDefault();
}

function preventMultiTouchZoom(event) {
  if (event.touches?.length > 1) event.preventDefault();
}

document.addEventListener("gesturestart", preventPinchZoom, { passive: false });
document.addEventListener("gesturechange", preventPinchZoom, { passive: false });
document.addEventListener("gestureend", event => {
  preventPinchZoom(event);
  scheduleAppHeightUpdates();
  setTimeout(updateResponsiveFieldText, 80);
}, { passive: false });
document.addEventListener("touchmove", preventMultiTouchZoom, { passive: false });

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", () => {
    updateAppHeight();
    updateResponsiveFieldText();
  });
  window.visualViewport.addEventListener("scroll", updateAppHeight);
}

init();
