const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  filename: String,
  path: String, // Path on the server or storage
  size: Number,
  uploadedAt: { type: Date, default: Date.now },
  mimeType: String
});

const padSchema = new mongoose.Schema({
  path: { 
    type: String, 
    required: true, 
    unique: true,
    index: true 
  },
  content: { 
    type: String, 
    default: '' 
  },
  isLocked: { 
    type: Boolean, 
    default: false 
  },
  passwordHash: { 
    type: String 
  },
  files: [fileSchema],
  expiresAt: { 
    type: Date,
    index: { expires: 0 } // Document auto-deletes when expiresAt is reached
  }
}, { timestamps: true });

module.exports = mongoose.model('Pad', padSchema);
