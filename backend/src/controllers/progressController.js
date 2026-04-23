const Progress = require('../models/Progress');

// @desc    Get user progress
// @route   GET /api/progress
// @access  Private
const getProgress = async (req, res) => {
  try {
    let progress = await Progress.findOne({ user: req.user.id });

    // If no progress found, create a new one (failsafe, though auth controller creates it on registration)
    if (!progress) {
       progress = await Progress.create({ user: req.user.id, completedModules: [], quizScores: [] });
    }

    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update module progress
// @route   POST /api/progress/module
// @access  Private
const updateModuleProgress = async (req, res) => {
  try {
    const { moduleId } = req.body;

    let progress = await Progress.findOne({ user: req.user.id });

    if (!progress) {
       progress = await Progress.create({ user: req.user.id, completedModules: [], quizScores: [] });
    }

    // Check if module is already completed
    const isCompleted = progress.completedModules.some(m => m.moduleId === moduleId);

    if (!isCompleted) {
      progress.completedModules.push({ moduleId });
      await progress.save();
    }

    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update quiz score (e.g. for drag-and-drop assessment)
// @route   POST /api/progress/quiz
// @access  Private
const updateQuizScore = async (req, res) => {
  try {
    const { quizId, score, passed } = req.body;

    let progress = await Progress.findOne({ user: req.user.id });

    if (!progress) {
       progress = await Progress.create({ user: req.user.id, completedModules: [], quizScores: [] });
    }

    // Find if quiz was already taken
    const existingQuizIndex = progress.quizScores.findIndex(q => q.quizId === quizId);

    if (existingQuizIndex >= 0) {
      // Update score if they retake and score higher, or passed state
      progress.quizScores[existingQuizIndex].score = Math.max(progress.quizScores[existingQuizIndex].score, score);
      progress.quizScores[existingQuizIndex].passed = progress.quizScores[existingQuizIndex].passed || passed;
      progress.quizScores[existingQuizIndex].completedAt = Date.now();
    } else {
      // Add new quiz score
      progress.quizScores.push({ quizId, score, passed });
    }

    await progress.save();
    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Certify user (called when they pass all requirements)
// @route   POST /api/progress/certify
// @access  Private
const certifyUser = async (req, res) => {
  try {
    let progress = await Progress.findOne({ user: req.user.id });

    if (!progress) {
       progress = await Progress.create({ user: req.user.id, completedModules: [], quizScores: [] });
    }

    // Generate certificate status if not already certified
    if (!progress.isCertified) {
      progress.isCertified = true;
      progress.certifiedAt = Date.now();
      await progress.save();
    }

    res.status(200).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProgress,
  updateModuleProgress,
  updateQuizScore,
  certifyUser
};
