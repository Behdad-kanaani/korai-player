'use strict';

function persistUserHistory(userHistory) {
  try {
    require('./database').getDb().setUserHistory(userHistory);
    return Promise.resolve();
  } catch (error) {
    return Promise.reject(error);
  }
}

async function flushUserHistoryWrites() {
  require('./database').flushDatabase();
}

module.exports = { persistUserHistory, flushUserHistoryWrites };
