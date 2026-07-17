const History = require("../models/History");


/**
 * Get All History
 */
exports.getHistory = async (
  req,
  res
) => {
  try {
    const history = await History.find({
      user: req.user._id,
    })
      .populate(
        "task",
        "title status"
      )
      .sort({
        executedAt: -1,
      });

    res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * Get Single History Record
 */
exports.getHistoryById = async (
  req,
  res
) => {
  try {
    const history =
      await History.findById(
        req.params.id
      )
        .populate("task")
        .populate(
          "user",
          "name email"
        );

    if (!history) {
      return res.status(404).json({
        success: false,
        message:
          "History record not found",
      });
    }

    res.status(200).json({
      success: true,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * Delete Single History Record
 */
exports.deleteHistory = async (
  req,
  res
) => {
  try {
    const history =
      await History.findById(
        req.params.id
      );

    if (!history) {
      return res.status(404).json({
        success: false,
        message:
          "History record not found",
      });
    }

    await History.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "History deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/**
 * Clear All User History
 */
exports.clearHistory = async (
  req,
  res
) => {
  try {
    await History.deleteMany({
      user: req.user._id,
    });

    res.status(200).json({
      success: true,
      message:
        "History cleared successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};