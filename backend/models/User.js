import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      required: function () {
        return this.role === 'admin';
      }
    },

    password: {
      type: String,
      required: function () {
        return this.role === 'admin';
      }
    },

    role: { type: String, enum: ['admin', 'user'], default: 'user' },

    username: {
      type: String,
      lowercase: true,
      trim: true,
      required: function () {
        return this.role === 'user';
      }
    },

    vehicleType: {
      type: String,
      enum: ['car', 'bike', 'ev', 'other'],
      lowercase: true,
      trim: true,
      required: function () {
        return this.role === 'user';
      }
    },

    mobile: { type: String, trim: true }
  },
  { timestamps: true }
);

// Unique only when the value is a real string
userSchema.index(
  { email: 1 },
  { unique: true, partialFilterExpression: { email: { $type: 'string' } } }
);
userSchema.index(
  { username: 1 },
  { unique: true, partialFilterExpression: { username: { $type: 'string' } } }
);

userSchema.statics.findByEmail = function (email) {
  return this.findOne({
    email: String(email).trim().toLowerCase(),
    role: 'admin'
  });
};

userSchema.statics.findByUsername = function (username) {
  return this.findOne({
    username: String(username).trim().toLowerCase(),
    role: 'user'
  });
};

userSchema.statics.verifyPassword = function (plain, hash) {
  return bcrypt.compareSync(String(plain), hash);
};

userSchema.statics.updateById = function (id, patch) {
  return this.findByIdAndUpdate(id, patch, { new: true, runValidators: true });
};

userSchema.statics.count = function () {
  return this.countDocuments();
};

userSchema.statics.sanitize = function (user) {
  if (!user) return null;
  const { _id, name, email, role, username, mobile, vehicleType, createdAt } = user;
  return {
    _id: String(_id),
    name,
    email,
    role,
    username,
    mobile,
    vehicleType,
    createdAt
  };
};

const User = mongoose.model('User', userSchema);

// Replaces the old indexes in the database
User.syncIndexes()
  .then(() => console.log('User indexes updated'))
  .catch((err) => console.log('Index error:', err.message));

export { User };
export default User;