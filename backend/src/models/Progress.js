const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    completedModules: [
      {
        moduleId: {
          type: String,
          required: true,
        },
        completedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    quizScores: [
      {
        quizId: {
          type: String,
          required: true,
        },
        score: {
          type: Number,
          required: true,
        },
        passed: {
          type: Boolean,
          required: true,
        },
        completedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    isCertified: {
      type: Boolean,
      default: false,
    },
    certifiedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Progress', progressSchema);
