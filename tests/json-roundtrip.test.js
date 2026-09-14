"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { META_KEYS } = require("../data-model.js");
const { CATEGORIES, DATA_VERSION, normaliseRecord } = require("../script.js");

const inputPath = process.argv[2];
const outputPath = process.argv[3];
if (!inputPath || !outputPath) throw new Error("Usage: node json-roundtrip.test.js input.json output.json");

const originalText = fs.readFileSync(inputPath, "utf8");
const imported = JSON.parse(originalText);
const sourceShoots = Array.isArray(imported) ? imported : imported.shoots;
assert(Array.isArray(sourceShoots) && sourceShoots.length, "Fixture must contain shoots");

const cleanShoots = sourceShoots.map(normaliseRecord);
for (let index = 0; index < cleanShoots.length; index += 1) {
  const source = sourceShoots[index];
  const clean = cleanShoots[index];
  const allowedFields = [...CATEGORIES[clean.category].details, ...CATEGORIES[clean.category].equipment].map(item => item.id);
  assert.deepEqual(Object.keys(clean), META_KEYS, `Shoot ${clean.id} has non-current top-level keys`);
  assert.deepEqual(Object.keys(clean.fields), allowedFields, `Shoot ${clean.id} has non-current field keys`);
  assert.equal(clean.id, source.id, `Shoot ${clean.id} changed ID`);
  assert.equal(clean.fields.date, source.fields?.date ?? source.date ?? "", `Shoot ${clean.id} changed date`);
  assert.equal(clean.fields.title, source.fields?.title ?? source.title ?? clean.fields.modelName, `Shoot ${clean.id} changed title`);
  assert.deepEqual(clean.photos, source.photos.slice(0, 4), `Shoot ${clean.id} changed photos`);
  if (source.modelNames && !source.fields?.modelName) {
    const [modelNumber, modelName] = Object.entries(source.modelNames)[0];
    assert.equal(clean.fields.modelNo, modelNumber, `Shoot ${clean.id} lost model number`);
    assert.equal(clean.fields.modelName, modelName, `Shoot ${clean.id} lost model name`);
  }
}

// All categories use the same authoritative current-schema projection.
for (const [category, schema] of Object.entries(CATEGORIES)) {
  const expectedFields = [...schema.details, ...schema.equipment].map(item => item.id);
  const synthetic = normaliseRecord({
    id: `all-categories-${category}`,
    category,
    date: "2020-01-02",
    legacyTopLevel: "remove me",
    fields: { obsoleteField: "remove me" },
    photos: ["data:image/jpeg;base64,TEST"]
  });
  assert.deepEqual(Object.keys(synthetic), META_KEYS, `${category} retained a legacy top-level key`);
  assert.deepEqual(Object.keys(synthetic.fields), expectedFields, `${category} retained a legacy field`);
  assert.equal(synthetic.fields.date, "2020-01-02", `${category} lost a valid date`);
  assert.deepEqual(synthetic.photos, ["data:image/jpeg;base64,TEST"], `${category} lost an embedded photo`);
}

const payload = { app: "Shoot Recorder Pro", dataVersion: DATA_VERSION, exportedAt: "stable-test", category: imported.category || "all", customLists: imported.customLists || {}, shoots: cleanShoots };
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2));

const reloaded = JSON.parse(fs.readFileSync(outputPath, "utf8"));
const secondShoots = reloaded.shoots.map(normaliseRecord);
assert.deepEqual(secondShoots, cleanShoots, "Second save accumulated or changed structure");
assert(!JSON.stringify(secondShoots).includes('"imageFolder"'), "Legacy imageFolder survived export");
assert(!JSON.stringify(secondShoots).includes('"modelNames"'), "Legacy modelNames survived export");
assert(!JSON.stringify(secondShoots).includes('"setStyles"'), "Legacy setStyles survived export");
assert(!JSON.stringify(secondShoots).includes('"cameraNames"'), "Legacy cameraNames survived export");

console.log(`Validated ${cleanShoots.length} real shoots and ${Object.keys(CATEGORIES).length} categories: legacy import, clean export, reload, and stable second export`);
