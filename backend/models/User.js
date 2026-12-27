
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true
    },

    email: {
      type: String,
      unique: true,
      sparse: true,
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

    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user'
    },

    username: {
      type: String,
      unique: true,
      sparse: true,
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

    mobile: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Find admin by email
userSchema.statics.findByEmail = function (email) {
  return this.findOne({
    email: String(email).trim().toLowerCase(),
    role: 'admin'
  });
};

// Find user by username
userSchema.statics.findByUsername = function (username) {
  return this.findOne({
    username: String(username).trim().toLowerCase(),
    role: 'user'
  });
};

// Verify admin password
userSchema.statics.verifyPassword = function (plain, hash) {
  return bcrypt.compareSync(String(plain), hash);
};

// Update user
userSchema.statics.updateById = function (id, patch) {
  return this.findByIdAndUpdate(
    id,
    patch,
    { new: true, runValidators: true }
  );
};

// Count users
userSchema.statics.count = function () {
  return this.countDocuments();
};

// Sanitize user data
userSchema.statics.sanitize = function (user) {
  if (!user) return null;

  const {
    _id,
    name,
    email,
    role,
    username,
    mobile,
    vehicleType,
    createdAt
  } = user;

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

export { User };
export default User;
