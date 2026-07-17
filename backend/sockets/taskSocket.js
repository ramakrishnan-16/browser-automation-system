const { SOCKET_EVENTS } = require(
  "../utils/constants"
);

let io = null;

/**
 * Initialize Socket Server
 */
const initializeSocket = (
  socketServer
) => {
  io = socketServer;

  io.on(
    SOCKET_EVENTS.CONNECT,
    (socket) => {
      console.log(
        `Socket Connected: ${socket.id}`
      );

      /**
       * Join Task Room
       */
      socket.on(
        "join_task",
        (taskId) => {
          socket.join(taskId);

          console.log(
            `Joined Task Room: ${taskId}`
          );
        }
      );

      /**
       * Leave Task Room
       */
      socket.on(
        "leave_task",
        (taskId) => {
          socket.leave(taskId);

          console.log(
            `Left Task Room: ${taskId}`
          );
        }
      );

      socket.on(
        SOCKET_EVENTS.DISCONNECT,
        () => {
          console.log(
            `Socket Disconnected: ${socket.id}`
          );
        }
      );
    }
  );
};

/**
 * Emit Task Created
 */
const emitTaskCreated = (
  task
) => {
  if (!io) return;

  io.emit(
    SOCKET_EVENTS.TASK_CREATED,
    task
  );
};

/**
 * Emit Task Started
 */
const emitTaskStarted = (
  taskId,
  data
) => {
  if (!io) return;

  io.to(taskId).emit(
    SOCKET_EVENTS.TASK_STARTED,
    data
  );
};

/**
 * Emit Task Running
 */
const emitTaskRunning = (
  taskId,
  data
) => {
  if (!io) return;

  io.to(taskId).emit(
    SOCKET_EVENTS.TASK_RUNNING,
    data
  );
};

/**
 * Emit Task Log
 */
const emitTaskLog = (
  taskId,
  log
) => {
  if (!io) return;

  io.to(taskId).emit(
    SOCKET_EVENTS.TASK_LOG,
    log
  );
};

/**
 * Emit Task Completed
 */
const emitTaskCompleted = (
  taskId,
  data
) => {
  if (!io) return;

  io.to(taskId).emit(
    SOCKET_EVENTS.TASK_COMPLETED,
    data
  );
};

/**
 * Emit Task Failed
 */
const emitTaskFailed = (
  taskId,
  error
) => {
  if (!io) return;

  io.to(taskId).emit(
    SOCKET_EVENTS.TASK_FAILED,
    error
  );
};

module.exports = {
  initializeSocket,

  emitTaskCreated,
  emitTaskStarted,
  emitTaskRunning,
  emitTaskLog,
  emitTaskCompleted,
  emitTaskFailed,
};