"use strict";

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.ShootRecorderDataModel = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const META_KEYS = ["id", "category", "dataVersion", "fields", "notes", "photos", "createdAt", "updatedAt"];
  const FIELD_ALIASES = {
    totalImages: ["imageCount"],
    totalVideos: ["videoCount"],
    cameraType: ["cameraName", "camera"],
    primaryCamera: ["cameraType", "cameraName", "camera"],
    backupCamera: ["secondCamera", "backupCameraName"],
    lightingSetup: ["lightingName", "lighting"],
    editStatus: ["shootStatus"],
    deliveryStatus: ["clientDeliveryStatus"],
    contentShare: ["contentShared"],
    release: ["modelRelease"],
    paid: ["paidStatus"],
    amount: ["paidAmount"],
    modelNo: ["modelSlot"],
    setNo: ["shootSet", "shootNo"],
    styles: ["styleName", "style"]
  };

  function isObject(value) { return value !== null && typeof value === "object" && !Array.isArray(value); }

  function categoryOf(record, categories) {
    const raw = String(record?.category || record?.shootCategory || record?.shootTypeCategory || "model").trim().toLowerCase();
    if (categories[raw]) return raw;
    const slug = raw.replace(/[_\s]+/g, "-");
    if (categories[slug]) return slug;
    if (["fashion", "fashion-shoot", "fashion-shoots", "model-shoot", "model-shoots"].includes(slug)) return "model";
    const byName = Object.entries(categories).find(([, schema]) => schema.name.toLowerCase() === raw);
    return byName ? byName[0] : "model";
  }

  function firstDefined(record, sourceFields, keys) {
    for (const key of keys) {
      if (sourceFields[key] !== undefined && sourceFields[key] !== null) return sourceFields[key];
      if (record[key] !== undefined && record[key] !== null) return record[key];
    }
    return undefined;
  }

  function firstMeaningful(record, sourceFields, keys) {
    for (const key of keys) {
      const value = firstDefined(record, sourceFields, [key]);
      if (value !== undefined && value !== null && String(value).trim() !== "") return value;
    }
    return undefined;
  }

  function firstMapEntry(record, sourceFields, key) {
    const value = isObject(sourceFields[key]) ? sourceFields[key] : isObject(record[key]) ? record[key] : null;
    if (!value) return { key: undefined, value: undefined };
    const entry = Object.entries(value).find(([, item]) => item !== undefined && item !== null && String(item).trim());
    return entry ? { key: entry[0], value: entry[1] } : { key: undefined, value: undefined };
  }

  function legacyModelNames(record, sourceFields) {
    const entry = firstMapEntry(record, sourceFields, "modelNames");
    return { number: entry.key, name: entry.value };
  }

  function photoValues(record, sourceFields) {
    const array = Array.isArray(record.photos) ? record.photos : Array.isArray(sourceFields.photos) ? sourceFields.photos : Array.isArray(record.images) ? record.images : null;
    if (array) return array.slice(0, 4).filter(value => typeof value === "string" && value.length);
    return ["photoOne", "photoTwo", "photoThree", "photoFour"].map(key => firstDefined(record, sourceFields, [key])).filter(value => typeof value === "string" && value.length).slice(0, 4);
  }

  function toCurrentRecord(input, categories, dataVersion) {
    const record = isObject(input) ? input : {};
    const category = categoryOf(record, categories);
    const schema = categories[category];
    const sourceFields = isObject(record.fields) ? record.fields : {};
    const modelNames = category === "model" ? legacyModelNames(record, sourceFields) : { number: undefined, name: undefined };
    const fields = {};

    [...schema.details, ...schema.equipment].forEach(definition => {
      const aliases = FIELD_ALIASES[definition.id] || [];
      let value = firstDefined(record, sourceFields, [definition.id]);
      if (value === undefined || value === null || value === "") value = firstMeaningful(record, sourceFields, aliases);
      if (definition.id === "modelNo" && (value === undefined || value === "")) value = modelNames.number;
      if (definition.id === "modelName" && (value === undefined || value === "")) value = modelNames.name;
      if (definition.id === "styles" && (value === undefined || value === "")) value = firstMapEntry(record, sourceFields, "setStyles").value;
      if (definition.id === "cameraType" && (value === undefined || value === "")) value = firstMapEntry(record, sourceFields, "cameraNames").value;
      if (definition.id === "lightingSetup" && (value === undefined || value === "")) value = firstMapEntry(record, sourceFields, "lightingNames").value;
      if (definition.id === "paid" && value === "Yes") value = "Paid";
      fields[definition.id] = value === undefined || value === null ? "" : value;
    });

    if (category === "model") {
      if (!fields.title && fields.modelName) fields.title = fields.modelName;
      if (!fields.modelName && fields.title && (record.modelNames || sourceFields.modelNames)) fields.modelName = fields.title;
    }

    const notes = firstDefined(record, sourceFields, ["notes", "shootNotes"]);
    return {
      id: record.id,
      category,
      dataVersion,
      fields,
      notes: notes === undefined || notes === null ? "" : notes,
      photos: photoValues(record, sourceFields),
      createdAt: record.createdAt || "",
      updatedAt: record.updatedAt || record.createdAt || ""
    };
  }

  return { META_KEYS, FIELD_ALIASES, toCurrentRecord };
});
