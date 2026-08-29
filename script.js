"use strict";

const DB_NAME = "shoot_recorder_db";
const DB_VERSION = 3;
const STORE = "shoots";
const LEGACY_KEY = "photoshoot_recorder_v1";
const DATA_VERSION = 3;
const COMMON = {
  yesNo: ["Yes", "No"],
  paid: ["No", "Part Paid", "Paid"],
  edit: ["Unedited", "Selected", "Editing", "Retouching", "Completed"],
  delivery: ["Not Delivered", "Preview Delivered", "Part Delivered", "Fully Delivered"]
};
const f = (id, label, type = "text", options = [], placeholder = "", required = false, defaultValue = "") => ({ id, label, type, options, placeholder, required, defaultValue });
const commonCounts = [f("totalImages", "Total Images", "number", [], "0"), f("totalVideos", "Total Videos", "number", [], "0"), f("startTime", "Start Time", "time"), f("endTime", "End Time", "time")];
const paid = [f("paid", "Paid", "select", COMMON.paid, "", false, "No"), f("amount", "Amount (£)", "number", [], "0.00")];
const editDelivery = [f("editStatus", "Edit Status", "select", COMMON.edit, "", false, "Unedited"), f("deliveryStatus", "Delivery Status", "select", COMMON.delivery, "", false, "Not Delivered")];
const imageFormat = f("imageFormat", "Image Format", "select", ["DNG", "HEIF", "JPG", "RAW", "RAW + JPG", "TIFF"]);
const MODEL_DIRECTORY_FIELDS = [f("modelName", "Model"), f("client", "Client"), f("studio", "Studio"), f("location", "Location"), f("styles", "Style"), f("date", "Date")];

const CATEGORIES = {
  model: {
    name: "Model", icon: "M", description: "Studio, location and portfolio shoots", notes: "Shoot Notes", images: "Shoot Images",
    details: [f("title", "Shoot Title", "text", [], "E.g. Studio Portrait Session", true), f("client", "Client", "text", [], "Client Name Or Brand"), f("date", "Date", "date"), f("studio", "Studio"), f("location", "Location"), f("modelNo", "Model No."), f("modelName", "Model Name"), f("setNo", "Set No."), f("styles", "Styles"), ...commonCounts],
    equipment: [f("cameraType", "Camera / Video Camera"), f("lightingSetup", "Lighting Setup"), imageFormat, f("editStatus", "Shoot Status", "select", COMMON.edit, "", false, "Unedited"), f("deliveryStatus", "Client Delivery Status", "select", COMMON.delivery, "", false, "Not Delivered"), f("contentShare", "Content Share", "select", COMMON.yesNo, "", false, "No"), f("release", "Release", "select", COMMON.yesNo, "", false, "No"), f("idPhoto", "ID Photo", "select", COMMON.yesNo, "", false, "No"), ...paid]
  },
  wedding: {
    name: "Wedding", icon: "W", description: "Ceremonies, receptions and couples", notes: "Wedding Notes", images: "Wedding Images",
    details: [f("title", "Wedding Title", "text", [], "Job name", true), f("client", "Couple / Client"), f("date", "Wedding Date", "date"), f("venue", "Venue"), f("ceremony", "Ceremony"), f("coupleNames", "Couple Names"), f("bookingNo", "Booking No."), f("package", "Package", "select", ["Ceremony Only", "Half Day", "Full Day", "Custom"]), f("coverage", "Coverage", "select", ["Preparations", "Ceremony", "Reception", "Full Day", "Custom"]), f("totalImages", "Total Images", "number", [], "0"), f("totalVideos", "Total Videos", "number", [], "0")],
    equipment: [f("primaryCamera", "Primary Camera"), f("backupCamera", "Backup Camera"), imageFormat, f("contract", "Contract", "select", ["Not Received", "Received", "Signed"]), f("weddingSchedule", "Wedding Schedule", "select", ["Not Received", "Received", "Confirmed", "Updated"]), f("startTime", "Start Time", "time"), f("endTime", "End Time", "time"), f("editStatus", "Edit Status", "select", COMMON.edit, "", false, "Unedited"), f("previewShared", "Preview Shared", "select", COMMON.yesNo, "", false, "No"), ...paid]
  },
  landscape: {
    name: "Landscape", icon: "L", description: "Scenery, locations and conditions", notes: "Shoot Notes", images: "Shoot Images",
    details: [f("title", "Shoot Title", "text", [], "Session name", true), f("project", "Project"), f("date", "Date", "date"), f("area", "Area"), f("location", "Location"), f("subject", "Subject", "select", ["Mountains", "Woodland", "Coast", "Waterfall", "Countryside", "Cityscape", "Architecture", "Other"]), f("shootType", "Shoot Type", "select", ["Sunrise", "Sunset", "Seascape", "Long Exposure", "Panorama", "Astrophotography", "General"]), f("conditions", "Conditions", "select", ["Clear", "Partly Cloudy", "Overcast", "Rain", "Snow", "Fog", "Stormy", "Mixed"]), ...commonCounts],
    equipment: [f("camera", "Camera"), f("lens", "Lens"), f("support", "Tripod / Support", "select", ["Handheld", "Tripod", "Monopod", "Gimbal"]), f("filters", "Filters", "select", ["None", "Polariser", "ND", "Graduated ND", "Multiple"]), imageFormat, f("editStatus", "Edit Status", "select", COMMON.edit, "", false, "Unedited"), f("goldenHour", "Golden Hour", "select", COMMON.yesNo, "", false, "No"), f("permit", "Permit", "select", ["Not Required", "Approved", "Pending", "N/A"]), f("cost", "Cost (£)", "number")]
  },
  "street-night": {
    name: "Street & Night", icon: "S/N", description: "Urban, documentary and low-light photography", notes: "Shoot Notes", images: "Shoot Images",
    details: [f("title", "Shoot Title", "text", [], "Session name", true), f("project", "Project"), f("date", "Date", "date"), f("area", "Area"), f("location", "Location"), f("shootType", "Shoot Type", "select", ["Street", "Night", "Street & Night"]), f("subject", "Subject", "select", ["People", "Architecture", "Transport", "Nightlife", "Urban Details", "Other"]), f("conditions", "Conditions", "select", ["Daylight", "Dusk", "Night", "Rain", "Fog", "Busy", "Quiet", "Mixed"]), ...commonCounts],
    equipment: [f("camera", "Camera"), f("lens", "Lens"), f("isoRange", "ISO Range"), f("support", "Support", "select", ["Handheld", "Tripod", "Monopod", "Gimbal"]), imageFormat, f("editStatus", "Edit Status", "select", COMMON.edit, "", false, "Unedited"), f("permission", "Permission", "select", ["Not Required", "Obtained", "Restricted", "N/A"]), f("flashUsed", "Flash Used", "select", COMMON.yesNo, "", false, "No"), f("longExposure", "Long Exposure", "select", COMMON.yesNo, "", false, "No")]
  },
  wildlife: {
    name: "Wildlife", icon: "W", description: "Species, habitats and behaviour", notes: "Field Notes", images: "Shoot Images",
    details: [f("title", "Shoot Title", "text", [], "Session name", true), f("project", "Project"), f("date", "Date", "date"), f("habitat", "Habitat", "select", ["Woodland", "Wetland", "Grassland", "Coast", "Mountain", "Urban", "Garden", "Other"]), f("location", "Location"), f("subjectType", "Subject Type", "select", ["Bird", "Mammal", "Insect", "Reptile", "Amphibian", "Marine", "Other"]), f("species", "Species"), f("conditions", "Conditions", "select", ["Clear", "Overcast", "Rain", "Snow", "Fog", "Windy", "Mixed"]), ...commonCounts],
    equipment: [f("camera", "Camera"), f("lens", "Lens"), f("support", "Support", "select", ["Handheld", "Tripod", "Monopod", "Beanbag", "Gimbal Head"]), f("hide", "Hide / Camouflage", "select", ["None", "Permanent Hide", "Portable Hide", "Camouflage Clothing", "Vehicle"]), imageFormat, f("editStatus", "Edit Status", "select", COMMON.edit, "", false, "Unedited"), f("behaviourLogged", "Behaviour Logged", "select", COMMON.yesNo, "", false, "No"), f("permit", "Permit", "select", ["Not Required", "Approved", "Pending", "N/A"]), f("cost", "Cost (£)", "number")]
  },
  sports: {
    name: "Sports", icon: "S", description: "Matches, competitors and action", notes: "Event Notes", images: "Event Images",
    details: [f("title", "Shoot Title", "text", [], "Job name", true), f("client", "Client / Publication"), f("date", "Date", "date"), f("sport", "Sport", "select", ["Football", "Rugby", "Cricket", "Athletics", "Cycling", "Motorsport", "Tennis", "Boxing", "Swimming", "Other"]), f("venue", "Venue"), f("jobNo", "Job No."), f("eventMatch", "Event / Match"), f("teams", "Teams / Competitors"), f("coverage", "Coverage", "select", ["Full Event", "First Half", "Second Half", "Selected Period", "Individual Competitor", "Custom"]), ...commonCounts],
    equipment: [...paid, f("camera", "Camera"), f("lens", "Lens"), f("support", "Support", "select", ["Handheld", "Monopod", "Tripod", "Gimbal"]), ...editDelivery, f("accreditation", "Accreditation", "select", ["Not Required", "Pending", "Approved", "Refused"]), f("usageRights", "Usage Rights", "select", ["Not Agreed", "Editorial", "Commercial", "Full Rights", "Restricted"])]
  },
  product: {
    name: "Product", icon: "P", description: "Commercial, catalogue and still-life photography", notes: "Product Notes", images: "Product Images",
    details: [f("title", "Shoot Title", "text", [], "Job name", true), f("client", "Client / Brand"), f("date", "Date", "date"), f("studio", "Studio"), f("product", "Product"), f("jobNo", "Job No."), f("productCode", "Product Code"), f("shootType", "Shoot Type", "select", ["Catalogue", "E-commerce", "Advertising", "Packaging", "Still Life", "Lifestyle", "360-degree"]), f("background", "Background", "select", ["White", "Black", "Grey", "Coloured", "Transparent Required", "Environmental", "Custom"]), ...commonCounts],
    equipment: [...paid, f("camera", "Camera"), f("lens", "Lens"), f("lightingSetup", "Lighting Setup"), f("backdrop", "Backdrop / Surface"), ...editDelivery, f("usageRights", "Usage Rights", "select", ["Not Agreed", "Web", "Print", "Advertising", "Full Rights", "Restricted"])]
  },
  property: {
    name: "Property", icon: "P", description: "Interiors, exteriors and architecture", notes: "Property Notes", images: "Property Images",
    details: [f("client", "Client / Agent"), f("date", "Date", "date"), f("propertyType", "Property Type", "select", ["House", "Flat", "Commercial", "Retail", "Office", "Industrial", "Land", "Other"]), f("address", "Address"), f("jobNo", "Job No."), f("contact", "Contact"), f("shootPackage", "Shoot Package", "select", ["Photography Only", "Photography & Video", "Full Property Package", "Custom"]), f("occupancy", "Occupancy", "select", ["Vacant", "Owner Occupied", "Tenant Occupied", "Staged"]), ...commonCounts],
    equipment: [...paid, f("camera", "Camera"), f("lens", "Lens"), f("lighting", "Lighting"), ...editDelivery, f("floorPlan", "Floor Plan", "select", ["Not Required", "Required", "Supplied", "Completed"]), f("droneUsed", "Drone Used", "select", ["No", "Planned", "Completed"])]
  }
};

const $ = id => document.getElementById(id);
const views = ["chooserView", "formView", "directoryView", "dataView"];
let currentCategory = "model";
let selectedCategory = "";
let exportCategoryScope = "";
let photos = [null, null, null, null];
let dbPromise;
let datePickerState = { year: 2026, month: 1, day: 1 };
let datePickerInput = null;
let datePickerDisplay = null;
let formDirty = false;
let pendingLeaveAction = null;

function markFormDirty() { formDirty = true; }
function requestFormLeave(action) {
  if ($("formView").classList.contains("active") && formDirty) { pendingLeaveAction = action; $("unsavedDialog").showModal(); return; }
  action();
}
function stayOnUnsavedShoot() { pendingLeaveAction = null; $("unsavedDialog").close(); }
function leaveUnsavedShoot() { const action = pendingLeaveAction; pendingLeaveAction = null; formDirty = false; $("unsavedDialog").close(); action?.(); }

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}
async function store(mode, action) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode); const os = tx.objectStore(STORE); const request = action(os);
    request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error);
  });
}
const getAll = () => store("readonly", os => os.getAll());
async function legacyPhotos(id) {
  const db = await openDb();
  if (!db.objectStoreNames.contains("shootPhotos")) return [];
  const value = await new Promise((resolve, reject) => { const tx = db.transaction("shootPhotos", "readonly"); const request = tx.objectStore("shootPhotos").get(id); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
  return Array.isArray(value?.photos) ? value.photos : [];
}
async function getOne(id) { const value = await store("readonly", os => os.get(id)); if (value && !value.photos?.length) value.photos = await legacyPhotos(id); return value; }
const putOne = value => store("readwrite", os => os.put(value));
const removeOne = id => store("readwrite", os => os.delete(id));
function normaliseRecord(record = {}) {
  const category = CATEGORIES[record.category] ? record.category : "model";
  const fields = { ...(record.fields || {}) };
  Object.entries(record).forEach(([key, value]) => {
    if (!["id", "category", "fields", "photos", "notes", "createdAt", "updatedAt", "dataVersion"].includes(key) && fields[key] === undefined) fields[key] = value;
  });
  ["title", "client", "date", "studio", "location", "modelName", "imageCount", "videoCount", "startTime", "endTime", "shootNotes"].forEach(key => {
    if (fields[key] === undefined && record[key] !== undefined) fields[key] = record[key];
  });
  if (fields.totalImages === undefined) fields.totalImages = fields.imageCount || "";
  if (fields.totalVideos === undefined) fields.totalVideos = fields.videoCount || "";
  return { ...record, category, fields, notes: record.notes ?? fields.shootNotes ?? "", photos: Array.isArray(record.photos) ? record.photos.slice(0, 4) : [], dataVersion: DATA_VERSION };
}

function showView(id) { views.forEach(v => $(v).classList.toggle("active", v === id)); $("appNav").hidden = id === "chooserView"; window.scrollTo(0, 0); }
function toast(message) { const el = $("toast"); el.textContent = message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 2600); }
function padDatePart(value) { return String(value).padStart(2, "0"); }
function todayISO() { const now = new Date(); return `${now.getFullYear()}-${padDatePart(now.getMonth() + 1)}-${padDatePart(now.getDate())}`; }
function parseISODate(value) {
  const [year, month, day] = String(value || todayISO()).split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day ? { year, month, day } : parseISODate(todayISO());
}
function ordinalDay(day) { const mod100 = day % 100; if (mod100 >= 11 && mod100 <= 13) return `${day}th`; return `${day}${day % 10 === 1 ? "st" : day % 10 === 2 ? "nd" : day % 10 === 3 ? "rd" : "th"}`; }
function displayDate(value) {
  if (!value) return "";
  const { year, month, day } = parseISODate(value); const date = new Date(year, month - 1, day);
  return `${date.toLocaleDateString("en-GB", { weekday: "long" })} ${ordinalDay(day)} ${date.toLocaleDateString("en-GB", { month: "long" })} ${year}`;
}
function daysInMonth(year, month) { return new Date(year, month, 0).getDate(); }
function renderDatePicker() {
  datePickerState.day = Math.min(datePickerState.day, daysInMonth(datePickerState.year, datePickerState.month));
  $("dateDayValue").textContent = padDatePart(datePickerState.day);
  $("dateMonthValue").textContent = new Date(2020, datePickerState.month - 1, 1).toLocaleDateString("en-GB", { month: "short" });
  $("dateYearValue").textContent = datePickerState.year;
}
function changeDatePart(part, delta) {
  if (part === "day") { const date = new Date(datePickerState.year, datePickerState.month - 1, datePickerState.day + delta); datePickerState = { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() }; }
  if (part === "month") { const date = new Date(datePickerState.year, datePickerState.month - 1 + delta, 1); datePickerState.year = date.getFullYear(); datePickerState.month = date.getMonth() + 1; }
  if (part === "year") datePickerState.year = Math.min(2100, Math.max(1970, datePickerState.year + delta));
  renderDatePicker();
}
function openDatePicker(input, display) { datePickerInput = input; datePickerDisplay = display; datePickerState = parseISODate(input.value); renderDatePicker(); $("datePickerModal").hidden = false; $("dateDayNext").focus(); }
function closeDatePicker() { $("datePickerModal").hidden = true; datePickerDisplay?.focus(); }
function applyDatePicker() { datePickerInput.value = `${datePickerState.year}-${padDatePart(datePickerState.month)}-${padDatePart(datePickerState.day)}`; datePickerDisplay.value = displayDate(datePickerInput.value); markFormDirty(); closeDatePicker(); }
function normaliseTime(value) { const digits = String(value || "").replace(/\D/g, "").slice(0, 4); return digits.length <= 2 ? digits : `${digits.slice(0, 2)}:${digits.slice(2)}`; }
function finishTime(value) { const digits = String(value || "").replace(/\D/g, "").slice(0, 4); if (!digits) return ""; const padded = digits.padEnd(4, "0"); return `${String(Math.min(Number(padded.slice(0, 2)) || 0, 23)).padStart(2, "0")}:${String(Math.min(Number(padded.slice(2, 4)) || 0, 59)).padStart(2, "0")}`; }
function makeField(field) {
  const label = document.createElement("label"); label.dataset.field = field.id; label.append(document.createTextNode(field.label));
  let input;
  if (field.type === "select") {
    input = document.createElement("select"); input.append(new Option("Select", "")); field.options.forEach(option => input.append(new Option(option, option)));
    input.classList.add("placeholder-selected");
    input.addEventListener("change", () => input.classList.toggle("placeholder-selected", !input.value));
  } else if (field.type === "date") {
    input = document.createElement("input"); input.type = "hidden"; input.id = `field-${field.id}`; input.name = field.id;
    const display = document.createElement("input"); display.type = "text"; display.id = `field-${field.id}-display`; display.readOnly = true; display.placeholder = "Choose date"; display.className = "date-display";
    label.htmlFor = display.id; display.addEventListener("click", () => openDatePicker(input, display)); display.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openDatePicker(input, display); } });
    label.append(input, display); return label;
  } else {
    input = document.createElement("input"); input.type = field.type === "time" ? "text" : field.type; input.placeholder = field.type === "time" ? "HH:MM" : field.placeholder || "Enter details";
    if (field.type === "time") { input.inputMode = "numeric"; input.autocomplete = "off"; input.maxLength = 5; input.addEventListener("input", event => { event.target.value = normaliseTime(event.target.value); }); input.addEventListener("blur", event => { event.target.value = finishTime(event.target.value); }); }
    if (field.type === "number") { input.min = "0"; input.step = field.id === "amount" || field.id === "cost" ? "0.01" : "1"; }
  }
  input.id = `field-${field.id}`; input.name = field.id; input.required = field.required; input.value = field.type === "select" ? "" : (field.defaultValue || ""); label.htmlFor = input.id; label.append(input); return label;
}
function renderForm(category, values = {}) {
  currentCategory = category; const schema = CATEGORIES[category];
  $("shootForm").dataset.category = category;
  $("categoryKicker").textContent = schema.name; $("notesHeading").textContent = schema.notes;
  $("detailsGrid").replaceChildren(...schema.details.map(makeField)); $("equipmentGrid").replaceChildren(...schema.equipment.map(makeField));
  [...schema.details, ...schema.equipment].forEach(field => { const input = $(`field-${field.id}`); if (values[field.id] !== undefined) input.value = values[field.id]; if (field.type === "select") input.classList.toggle("placeholder-selected", !input.value); if (field.type === "date") $(`field-${field.id}-display`).value = displayDate(input.value); });
  $("notes").value = values.__notes || ""; updateNotesCount(); renderPhotos(); formDirty = false;
}
function renderChooser() {
  $("categoryCards").replaceChildren(...Object.entries(CATEGORIES).map(([id, item]) => {
    const button = document.createElement("button"); button.type = "button"; button.className = "category-card"; button.dataset.category = id; button.setAttribute("role", "radio"); button.setAttribute("aria-checked", "false");
    button.innerHTML = `<span class="category-icon" aria-hidden="true">${item.icon}</span><strong>${item.name}</strong><small>${item.description}</small>`;
    button.addEventListener("click", () => openCategory(id)); return button;
  }));
}
function openCategory(id, fresh = true) { currentCategory = id; if (fresh) { $("recordId").value = ""; photos = [null, null, null, null]; } renderForm(id); showView("formView"); }
function clearForm(keepCategory = true) { $("recordId").value = ""; photos = [null, null, null, null]; renderForm(keepCategory ? currentCategory : "model"); }
function updateNotesCount() { $("notesCount").textContent = $("notes").value.length; }
function renderPhotos() {
  $("photoGrid").replaceChildren(...[0,1,2,3].map(index => {
    const slot = document.createElement("div"); slot.className = "photo-slot";
    const input = document.createElement("input"); input.type = "file"; input.accept = "image/*"; input.className = "photo-input"; input.setAttribute("aria-label", `${photos[index] ? "Replace" : "Choose"} image ${index + 1}`);
    const preview = document.createElement("button"); preview.type = "button"; preview.className = "photo-preview"; preview.setAttribute("aria-label", photos[index] ? `View image ${index + 1}` : `Choose image ${index + 1}`);
    if (photos[index]) {
      const img = new Image(); img.src = photos[index]; img.alt = `Shoot image ${index + 1}`; preview.append(img);
      preview.addEventListener("click", () => { $("largeImage").src = photos[index]; $("imageDialog").showModal(); });
      const replace = document.createElement("button"); replace.type = "button"; replace.className = "replace-photo-btn"; replace.innerHTML = '<span aria-hidden="true">&#8635;</span> Change'; replace.setAttribute("aria-label", `Replace image ${index + 1}`); replace.addEventListener("click", () => input.click()); slot.append(input, preview, replace);
    } else { preview.textContent = `Image ${index + 1}`; preview.addEventListener("click", () => input.click()); slot.append(input, preview); }
    input.addEventListener("change", async () => { if (input.files[0]) { photos[index] = await compressImage(input.files[0]); markFormDirty(); renderPhotos(); } }); return slot;
  }));
}
function compressImage(file) { return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onerror = reject; reader.onload = () => { const img = new Image(); img.onerror = reject; img.onload = () => { const scale = Math.min(1, 1400 / Math.max(img.width, img.height)); const canvas = document.createElement("canvas"); canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale); canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height); resolve(canvas.toDataURL("image/jpeg", .8)); }; img.src = reader.result; }; reader.readAsDataURL(file); }); }
function collectRecord() {
  const schema = CATEGORIES[currentCategory]; const fields = {};
  [...schema.details, ...schema.equipment].forEach(field => fields[field.id] = $(`field-${field.id}`).value.trim());
  return { id: $("recordId").value || `${Date.now().toString(36)}-${crypto.randomUUID?.() || Math.random().toString(36).slice(2)}`, category: currentCategory, dataVersion: DATA_VERSION, fields, notes: $("notes").value.trim(), photos: photos.filter(Boolean), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
}
async function saveCurrent(event) { event?.preventDefault(); if (!$("shootForm").reportValidity()) return; const previous = $("recordId").value ? await getOne($("recordId").value) : null; const fresh = collectRecord(); const record = previous ? { ...previous, ...fresh, fields: { ...(previous.fields || {}), ...fresh.fields }, createdAt: previous.createdAt || fresh.createdAt } : fresh; await putOne(record); $("recordId").value = record.id; formDirty = false; toast(`${CATEGORIES[currentCategory].name} record saved`); }
function formatDate(value) { if (!value) return "Not recorded"; const d = new Date(`${value}T12:00:00`); return Number.isNaN(d.valueOf()) ? value : new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(d); }
async function renderDirectory() {
  const records = (await Promise.all((await getAll()).map(item => getOne(item.id)))).map(normaliseRecord).sort((a,b) => String(b.fields.date || b.updatedAt).localeCompare(String(a.fields.date || a.updatedAt)));
  const term = $("search").value.trim().toLowerCase(); const filter = $("categoryFilter").value;
  const shown = records.filter(r => (!filter || r.category === filter) && (!term || JSON.stringify(r.fields).toLowerCase().includes(term) || r.notes.toLowerCase().includes(term) || CATEGORIES[r.category].name.toLowerCase().includes(term)));
  $("directoryStatus").textContent = `${shown.length} of ${records.length} record${records.length === 1 ? "" : "s"}`;
  if (!shown.length) { $("recordList").innerHTML = `<div class="empty-state">No matching shoots saved yet.</div>`; return; }
  $("recordList").replaceChildren(...shown.map(record => {
    const schema = CATEGORIES[record.category]; const card = document.createElement("article"); card.className = "record-card";
    const summaryKeys = record.category === "model" ? MODEL_DIRECTORY_FIELDS : [...schema.details, ...schema.equipment].filter(field => record.fields[field.id]).slice(1, 7);
    card.innerHTML = `<div class="record-head"><div><span class="category-badge">${schema.name}</span><h2>${escapeHtml(record.fields.title || "Untitled shoot")}</h2><p>${formatDate(record.fields.date)}</p></div><div class="record-actions"><button class="edit">Edit</button><button class="delete danger">Delete</button></div></div><dl>${summaryKeys.map(field => `<div><dt>${field.label}</dt><dd>${escapeHtml(field.id === "date" ? formatDate(record.fields.date) : record.fields[field.id] || "Not recorded")}</dd></div>`).join("")}</dl><div class="record-photos">${record.photos.map((src,i) => `<img src="${src}" alt="Shoot image ${i+1}">`).join("")}</div>`;
    card.querySelector(".edit").addEventListener("click", () => editRecord(record.id)); card.querySelector(".delete").addEventListener("click", async () => { if (confirm(`Delete “${record.fields.title || "Untitled shoot"}”?`)) { await removeOne(record.id); await renderDirectory(); toast("Record deleted"); } });
    card.querySelectorAll(".record-photos img").forEach(img => img.addEventListener("click", () => { $("largeImage").src = img.src; $("imageDialog").showModal(); })); return card;
  }));
}
async function editRecord(id) { const record = normaliseRecord(await getOne(id)); $("recordId").value = record.id; photos = [...record.photos, null, null, null, null].slice(0,4); renderForm(record.category, { ...record.fields, __notes: record.notes }); $("recordId").value = record.id; showView("formView"); }
function escapeHtml(value) { const div = document.createElement("div"); div.textContent = value ?? ""; return div.innerHTML; }
function showGuide() { const schema = CATEGORIES[currentCategory]; $("guideTitle").textContent = `${schema.name} Field Guide`; $("guideContent").innerHTML = [...schema.details, ...schema.equipment].map(field => `<section><h3>${field.label}${field.required ? " *" : ""}</h3><p><strong>Type:</strong> ${field.type}${field.defaultValue ? ` · <strong>Default:</strong> ${field.defaultValue}` : ""}${field.options.length ? `<br><strong>Options:</strong> ${field.options.join(", ")}` : ""}</p></section>`).join("") + `<section><h3>${schema.notes}</h3><p>Free text notes, up to 1,000 characters.</p></section><section><h3>${schema.images}</h3><p>Up to four representative images, compressed and stored locally.</p></section>`; $("guideDialog").showModal(); }
function updateExportScope() { const category = exportCategoryScope && CATEGORIES[exportCategoryScope]; $("exportBtn").textContent = category ? `Save ${category.name} Data` : "Save Full Database"; $("exportScope").textContent = category ? `This backup will contain ${category.name} records only.` : "This backup will contain records from all photography types."; }
async function exportData() { const allRecords = await Promise.all((await getAll()).map(async item => normaliseRecord(await getOne(item.id)))); const records = exportCategoryScope ? allRecords.filter(record => record.category === exportCategoryScope) : allRecords; const category = exportCategoryScope && CATEGORIES[exportCategoryScope]; const payload = { app: "Shoot Recorder Pro", dataVersion: DATA_VERSION, exportedAt: new Date().toISOString(), category: exportCategoryScope || "all", shoots: records }; const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `shoot-recorder-pro-${exportCategoryScope ? `${exportCategoryScope}-` : ""}${new Date().toISOString().slice(0,10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast(`${category ? category.name : "Full"} database saved (${records.length} record${records.length === 1 ? "" : "s"})`); }
async function importText(text) { const parsed = JSON.parse(text); const incoming = Array.isArray(parsed) ? parsed : parsed.shoots; if (!Array.isArray(incoming)) throw new Error("This file does not contain a shoot database."); const replace = confirm("Replace the local database? Select Cancel to merge instead."); if (replace) { for (const item of await getAll()) await removeOne(item.id); } for (const item of incoming) { const record = normaliseRecord(item); if (!record.id) record.id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`; await putOne(record); } toast(`${incoming.length} record${incoming.length === 1 ? "" : "s"} loaded`); }
async function migrateLegacy() { const raw = localStorage.getItem(LEGACY_KEY); if (!raw) return; try { const parsed = JSON.parse(raw); const records = Array.isArray(parsed) ? parsed : parsed.shoots; if (Array.isArray(records) && !(await getAll()).length) for (const item of records) await putOne(normaliseRecord(item)); localStorage.removeItem(LEGACY_KEY); } catch (error) { console.warn("Legacy data was preserved because migration could not complete.", error); } }

function bind() {
  const releaseTopButtons = () => document.querySelectorAll("#appNav button.pressed").forEach(button => button.classList.remove("pressed"));
  document.querySelectorAll("#appNav button").forEach(button => button.addEventListener("pointerdown", () => { releaseTopButtons(); button.classList.add("pressed"); }));
  window.addEventListener("pointerup", releaseTopButtons);
  window.addEventListener("pointercancel", releaseTopButtons);
  window.addEventListener("blur", releaseTopButtons);
  [["dateDayPrev", "day", -1], ["dateDayNext", "day", 1], ["dateMonthPrev", "month", -1], ["dateMonthNext", "month", 1], ["dateYearPrev", "year", -1], ["dateYearNext", "year", 1]].forEach(([id, part, delta]) => $(id).addEventListener("click", () => changeDatePart(part, delta)));
  $("datePickerCancel").addEventListener("click", closeDatePicker); $("datePickerApply").addEventListener("click", applyDatePicker);
  $("datePickerModal").addEventListener("click", event => { if (event.target === $("datePickerModal")) closeDatePicker(); });
  $("shootForm").addEventListener("input", markFormDirty); $("shootForm").addEventListener("change", markFormDirty);
  $("unsavedStayBtn").addEventListener("click", stayOnUnsavedShoot); $("unsavedLeaveBtn").addEventListener("click", leaveUnsavedShoot); $("unsavedDialog").addEventListener("cancel", event => { event.preventDefault(); stayOnUnsavedShoot(); });
  window.addEventListener("beforeunload", event => { if (!formDirty) return; event.preventDefault(); event.returnValue = ""; });
  $("homeBtn").addEventListener("click", () => requestFormLeave(() => showView("chooserView"))); $("typeBtn").addEventListener("click", () => requestFormLeave(() => showView("chooserView")));
  $("newBtn").addEventListener("click", () => requestFormLeave(() => clearForm())); $("clearFormTopBtn").addEventListener("click", () => requestFormLeave(() => clearForm())); $("clearFormBtn").addEventListener("click", () => requestFormLeave(() => clearForm()));
  $("clearImagesTopBtn").addEventListener("click", () => { photos = [null,null,null,null]; renderPhotos(); markFormDirty(); });
  $("saveTopBtn").addEventListener("click", () => $("shootForm").requestSubmit()); $("shootForm").addEventListener("submit", saveCurrent); $("notes").addEventListener("input", updateNotesCount);
  $("directoryBtn").addEventListener("click", () => requestFormLeave(async () => { if ($("formView").classList.contains("active")) $("categoryFilter").value = currentCategory; showView("directoryView"); await renderDirectory(); })); $("dataBtn").addEventListener("click", () => requestFormLeave(() => { exportCategoryScope = $("directoryView").classList.contains("active") ? $("categoryFilter").value : ""; updateExportScope(); showView("dataView"); }));
  $("search").addEventListener("input", renderDirectory); $("categoryFilter").addEventListener("change", renderDirectory); $("exportBtn").addEventListener("click", exportData); $("importBtn").addEventListener("click", () => $("importFile").click());
  $("importFile").addEventListener("change", async event => { try { await importText(await event.target.files[0].text()); } catch (error) { alert(error.message); } event.target.value = ""; });
  $("clearAllBtn").addEventListener("click", async () => { if (!confirm("Permanently delete all locally stored shoot records?")) return; for (const item of await getAll()) await removeOne(item.id); toast("All local data cleared"); });
  $("guideBtn").addEventListener("click", showGuide); $("closeGuideBtn").addEventListener("click", () => $("guideDialog").close()); $("closeImageBtn").addEventListener("click", () => $("imageDialog").close());
}
async function init() {
  renderChooser(); $("categoryFilter").append(new Option("All photography types", ""), ...Object.entries(CATEGORIES).map(([id, item]) => new Option(item.name, id))); bind(); await openDb(); await migrateLegacy();
}
init().catch(error => { console.error(error); alert("Shoot Recorder Pro could not open its local database."); });
