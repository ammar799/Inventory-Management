const logTransaction = (message) => {
  console.log(
    `[TRANSACTION LOG]: ${message}`
  );
};

const logStockUpdate = (message) => {
  console.log(
    `[STOCK UPDATE]: ${message}`
  );
};

const logLoginAttempt = (message) => {
  console.log(
    `[LOGIN ATTEMPT]: ${message}`
  );
};

module.exports = {
  logTransaction,
  logStockUpdate,
  logLoginAttempt,
};