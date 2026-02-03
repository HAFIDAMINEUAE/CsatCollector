const fs = require("fs/promises");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDir, "feedback.json");

const ensureDataFile = async () => {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dataFile);
  } catch (error) {
    await fs.writeFile(dataFile, "[]", "utf8");
  }
};

const readAllFeedback = async () => {
  await ensureDataFile();
  const raw = await fs.readFile(dataFile, "utf8");
  return JSON.parse(raw);
};

const writeAllFeedback = async (items) => {
  await ensureDataFile();
  await fs.writeFile(dataFile, JSON.stringify(items, null, 2), "utf8");
};

const appendFeedback = async (item) => {
  const items = await readAllFeedback();
  items.push(item);
  await writeAllFeedback(items);
};

module.exports = {
  appendFeedback,
};
