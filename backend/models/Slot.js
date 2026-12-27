import db from '../config/db.js';

const col = () => db.collection('slots');

export const Slot = {
  all: () => col().find(),

  findById: (id) => col().findById(id),
  findByCode: (code) => col().findOne({ code }),
  count: () => col().countDocuments(),

  /** Insert a slot — rejects duplicate codes */
  create(data) {
    if (col().findOne({ code: data.code })) {
      const err = new Error(`Slot code "${data.code}" already exists`);
      err.status = 409;
      throw err;
    }
    return col().create({ maintenance: false, ...data });
  },

  update: (id, patch) => col().findByIdAndUpdate(id, patch),
  remove: (id) => col().findByIdAndDelete(id),
};
