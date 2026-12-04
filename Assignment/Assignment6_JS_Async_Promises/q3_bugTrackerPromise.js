// Q3: Bug Tracker - Callback to Promise Migration
function getBugs(simulateFailure = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateFailure) {
        reject(new Error('API Failure: Unable to fetch bugs from server.'));
      } else {
        resolve(['UI glitch', 'API timeout', 'Login failure']);
      }
    }, 1000);
  });
}

const shouldFail = Math.random() < 0.3; // 30% random failure simulation
getBugs(shouldFail)
  .then((bugs) => {
    console.log('Fetched Bugs:');
    console.table(bugs);
  })
  .catch((error) => {
    console.error('Bug Tracker Error:', error.message);
  });
