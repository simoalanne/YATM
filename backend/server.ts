// NOTE: 
// - The structure of this server is not designed by me.
// - The original server code was written in JavaScript and can be found at ./deprecatedServer.js
// - That code is not maintainable and has several issues.
// - To address that, I sketched this new version that uses TypeScript and LowDB for simplicity.
// - This server keeps all the relevant functionality of the original server while improving code quality and maintainability.
// - Even this version is not all that great but works well enough when running this and the frontend locally...

import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import cors from "cors";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

interface Tag {
  id: number;
  name: string;
}

interface Task {
  id: number;
  name: string;
  tags: string;
  additional_data: string;
}

interface Timestamp {
  id: number;
  timestamp: string;
  task: number;
  type: number;
}

interface Options {
  id: number;
  theme: string;
  alternative: number;
  own_textual_data: string;
}

interface Database {
  tags: Tag[];
  tasks: Task[];
  timestamps: Timestamp[];
  options: Options[];
  _meta: { nextId: { [key: string]: number } };
}

type CollectionName = "tags" | "tasks" | "timestamps" | "options";

const initialData: Database = {
  tags: [
    { id: 1, name: "household chore" },
    { id: 2, name: "school" },
    { id: 3, name: "hobby" },
    { id: 4, name: "important" },
    { id: 5, name: "full stack" },
    { id: 6, name: "foo" },
  ],
  tasks: [
    { id: 1, name: "feed the cat", tags: "1,4", additional_data: "" },
    { id: 2, name: "code", tags: "2,3,5", additional_data: "" },
    { id: 3, name: "sleep", tags: "4,6", additional_data: "" },
    { id: 4, name: "breathe", tags: "3,6", additional_data: "" },
  ],
  timestamps: [
    { id: 1, timestamp: "2024-11-11 16:23:02.000", task: 1, type: 0 },
    { id: 2, timestamp: "2024-11-11 16:28:33.542", task: 1, type: 1 },
    { id: 3, timestamp: "2024-11-11 20:12:04.823", task: 1, type: 0 },
    { id: 4, timestamp: "2024-11-11 21:48:59.002", task: 1, type: 1 },
    { id: 5, timestamp: "2024-11-12 00:52:00.999", task: 1, type: 0 },
    { id: 6, timestamp: "2024-11-12 01:04:14.000", task: 1, type: 1 },
    { id: 7, timestamp: "2024-11-12 06:34:17.000", task: 1, type: 0 },
    { id: 8, timestamp: "2024-11-11 13:13:13.345", task: 2, type: 0 },
    { id: 9, timestamp: "2024-11-12 04:10:06.917", task: 2, type: 1 },
    { id: 10, timestamp: "2024-11-12 14:01:07.427", task: 2, type: 0 },
    { id: 11, timestamp: "2024-11-12 16:13:13.555", task: 2, type: 1 },
    { id: 12, timestamp: "2024-11-12 19:44:26.231", task: 2, type: 0 },
    { id: 13, timestamp: "2024-11-12 21:39:09.111", task: 2, type: 1 },
    { id: 14, timestamp: "2024-11-11 21:00:00.000", task: 3, type: 0 },
    { id: 15, timestamp: "2024-11-12 10:00:00.000", task: 3, type: 1 },
    { id: 16, timestamp: "2024-11-10 21:00:00.000", task: 4, type: 0 },
    { id: 17, timestamp: "2024-11-11 10:00:00.000", task: 4, type: 1 },
    { id: 18, timestamp: "2024-11-11 21:00:00.000", task: 4, type: 0 },
    { id: 19, timestamp: "2024-11-12 10:00:00.000", task: 4, type: 1 },
  ],
  options: [{ id: 1, theme: "light", alternative: 0, own_textual_data: "" }],
  _meta: { nextId: { tags: 7, tasks: 5, timestamps: 20, options: 2 } },
};

// ============ HELPERS ============

const log = (...args: unknown[]) => {
  console.log(...args);
};

const isValidCollection = (name: string): name is CollectionName => {
  return ["tags", "tasks", "timestamps", "options"].includes(name);
};

const getNextId = (db: Low<Database>, collection: CollectionName): number => {
  const id = db.data._meta.nextId[collection];
  db.data._meta.nextId[collection] = id + 1;
  return id;
};

// Initialize database
const adapter = new JSONFile<Database>("db.json");
const db = new Low(adapter, initialData);

await db.read();

const app = express();
app.use(cors());
app.use(express.json());

// GET all timestamps for a specific task
app.get("/timesfortask/:task", async (req: Request, res: Response) => {
  const taskId = parseInt(req.params.task, 10);
  log(`Fetching all timestamps for task ${taskId}.`);

  await db.read();
  const result = db.data.timestamps
    .filter((t) => t.task === taskId)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));

  log(JSON.stringify(result, null, 2));
  res.json(result);
});

// GET all timestamps of certain type for a specific task
app.get("/timesfortask/:task/:type", async (req: Request, res: Response) => {
  const taskId = parseInt(req.params.task, 10);
  const type = parseInt(req.params.type, 10);
  log(`Fetching timestamps of type ${type} for task ${taskId}.`);

  await db.read();
  const result = db.data.timestamps
    .filter((t) => t.task === taskId && t.type === type)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));

  log(JSON.stringify(result, null, 2));
  res.json(result);
});

// GET a specific options item
app.get("/options", async (_: Request, res: Response) => {
  await db.read();
  const result = db.data.options;

  log(JSON.stringify(result, null, 2));
  res.json(result);
});

// GET all items from a collection
app.get("/:collection", async (req: Request, res: Response) => {
  const collection = req.params.collection;

  if (!collection.endsWith("s") || !isValidCollection(collection)) {
    res.send("No such endpoint.");
    return;
  }

  log(`Fetching all ${collection}.`);
  await db.read();
  const result = db.data[collection];

  log(JSON.stringify(result, null, 2));
  res.json(result);
});

// GET a specific item from a collection
app.get("/:collection/:id", async (req: Request, res: Response) => {
  const collection = req.params.collection;
  const id = parseInt(req.params.id, 10);

  if (!collection.endsWith("s") || !isValidCollection(collection)) {
    res.send(`No collection resource called ${collection}.`);
    return;
  }

  log(`Fetching item from ${collection} with ID ${id}.`);
  await db.read();
  const result = db.data[collection].filter((item: any) => item.id === id);

  log(JSON.stringify(result, null, 2));
  res.json(result);
});

// POST a new item
app.post("/:collection", async (req: Request, res: Response) => {
  const collection = req.params.collection as CollectionName;
  log(`Adding a new item to ${collection}.`);

  await db.read();
  const id = getNextId(db, collection);

  let newItem: Tag | Task | Timestamp | Options;

  switch (collection) {
    case "tags":
      newItem = { id, name: req.body.name };
      db.data.tags.push(newItem);
      break;
    case "tasks":
      newItem = {
        id,
        name: req.body.name,
        tags: req.body.tags ?? "",
        additional_data: req.body.additional_data ?? "",
      };
      db.data.tasks.push(newItem);
      break;
    case "timestamps":
      newItem = {
        id,
        timestamp: req.body.timestamp,
        task: req.body.task,
        type: req.body.type,
      };
      db.data.timestamps.push(newItem);
      break;
    case "options":
      newItem = {
        id,
        theme: req.body.theme ?? "default",
        alternative: req.body.alternative ?? 0,
        own_textual_data: req.body.own_textual_data ?? "",
      };
      db.data.options.push(newItem);
      break;
    default:
      res.status(400).json({ error: "Invalid collection" });
      return;
  }

  await db.write();
  log({ id });
  res.json({ id });
});

// PUT (replace) an item
app.put("/:collection/:id", async (req: Request, res: Response) => {
  const collection = req.params.collection as CollectionName;
  const id = parseInt(req.params.id, 10);
  log(`Adding or replacing item in ${collection} with ID ${id}.`);

  await db.read();

  // Remove existing item if present
  (db.data[collection] as any[]) = db.data[collection].filter(
    (item: any) => item.id !== id
  );

  // Update nextId if necessary
  if (id >= db.data._meta.nextId[collection]) {
    db.data._meta.nextId[collection] = id + 1;
  }

  let newItem: Tag | Task | Timestamp | Options;

  switch (collection) {
    case "tags":
      newItem = { id, name: req.body.name };
      db.data.tags.push(newItem);
      break;
    case "tasks":
      newItem = {
        id,
        name: req.body.name,
        tags: req.body.tags ?? "",
        additional_data: req.body.additional_data ?? "",
      };
      db.data.tasks.push(newItem);
      break;
    case "timestamps":
      newItem = {
        id,
        timestamp: req.body.timestamp,
        task: req.body.task,
        type: req.body.type,
      };
      db.data.timestamps.push(newItem);
      break;
    case "options":
      newItem = {
        id,
        theme: req.body.theme,
        alternative: req.body.alternative,
        own_textual_data: req.body.own_textual_data,
      };
      db.data.options.push(newItem);
      break;
    default:
      res.status(400).json({ error: "Invalid collection" });
      return;
  }

  await db.write();
  log({ id });
  res.json({ id });
});

// PATCH (update) an item
app.patch("/:collection/:id", async (req: Request, res: Response) => {
  const collection = req.params.collection as CollectionName;
  const id = parseInt(req.params.id, 10);
  log(`Updating item in ${collection} with ID ${id}.`);
  log(req.body);

  if (!isValidCollection(collection)) {
    res.status(400).json({ error: "Invalid collection" });
    return;
  }

  await db.read();
  const items = db.data[collection] as any[];
  const itemIndex = items.findIndex((item: any) => item.id === id);

  if (itemIndex === -1) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  // Update only provided fields
  const keys = Object.keys(req.body);
  if (keys.length === 0) {
    res.json({ error: "No valid fields to update." });
    return;
  }

  for (const key of keys) {
    if (key !== "id") {
      items[itemIndex][key] = req.body[key];
    }
  }

  await db.write();
  log({ id });
  res.json({ id: id.toString() });
});

// DELETE an item
app.delete("/:collection/:id", async (req: Request, res: Response) => {
  const collection = req.params.collection as CollectionName;
  const id = parseInt(req.params.id, 10);
  log(`Deleting /${collection}/${id}.`);

  if (!isValidCollection(collection)) {
    res.status(400).json({ error: "Invalid collection" });
    return;
  }

  await db.read();
  (db.data[collection] as any[]) = db.data[collection].filter(
    (item: any) => item.id !== id
  );
  await db.write();

  log([]);
  res.json([]);
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(3000, () => {
  console.log(`Listening for API requests on http://localhost:3000`);
});
