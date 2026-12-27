import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');

export const newId = () => crypto.randomBytes(12).toString('hex');

function matches(doc, query = {}) {
  return Object.entries(query).every(([key, condition]) => {
    const value = doc[key];
    if (condition !== null && typeof condition === 'object' && !Array.isArray(condition)) {
      if ('$in' in condition) return condition.$in.includes(value);
      if ('$ne' in condition) return value !== condition.$ne;
      if ('$gte' in condition) return new Date(value) >= new Date(condition.$gte);
      if ('$lte' in condition) return new Date(value) <= new Date(condition.$lte);
      return false;
    }
    return value === condition;
  });
}

class Collection {
  constructor(name) {
    this.file = path.join(DATA_DIR, `${name}.json`);
    this.docs = [];
    this._load();
  }

  _load() {
    if (!fs.existsSync(this.file)) return;
    this.docs = JSON.parse(fs.readFileSync(this.file, 'utf-8'));
  }

  _save() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(this.file, JSON.stringify(this.docs, null, 2));
  }

  find(query = {}) {
    return this.docs.filter((doc) => matches(doc, query));
  }

  findOne(query = {}) {
    return this.docs.find((doc) => matches(doc, query)) || null;
  }

  create(data) {
    const doc = {
      ...data,
      _id: data._id || newId(),
      createdAt: data.createdAt || new Date().toISOString(),
    };
    this.docs.push(doc);
    this._save();
    return doc;
  }

  findById(id) {
    return this.docs.find((doc) => doc._id === id) || null;
  }

  findByIdAndUpdate(id, patch = {}) {
    const doc = this.findById(id);
    if (!doc) return null;
    Object.assign(doc, patch, { updatedAt: new Date().toISOString() });
    this._save();
    return doc;
  }

  findByIdAndDelete(id) {
    const index = this.docs.findIndex((doc) => doc._id === id);
    if (index === -1) return null;
    const [removed] = this.docs.splice(index, 1);
    this._save();
    return removed;
  }

  countDocuments(query = {}) {
    return this.find(query).length;
  }
}

class MiniDB {
  constructor() {
    this.collections = new Map();
  }

  collection(name) {
    if (!this.collections.has(name)) {
      this.collections.set(name, new Collection(name));
    }
    return this.collections.get(name);
  }
}

const db = new MiniDB();
export default db;
