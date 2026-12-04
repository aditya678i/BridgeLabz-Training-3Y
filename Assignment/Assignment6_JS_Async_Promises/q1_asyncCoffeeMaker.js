// Q1: The Startup Morning - Async Coffee Maker (Promise Chaining)
function simulateStep(stepName, delayMs) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random failure (15% chance)
      if (Math.random() < 0.15) {
        reject(new Error(`Failed during: ${stepName}`));
      } else {
        console.log(`✔ ${stepName} completed`);
        resolve();
      }
    }, delayMs);
  });
}

function boilWater() {
  return simulateStep('Boiling water', 1200);
}

function brewCoffee() {
  return simulateStep('Brewing coffee', 1500);
}

function pourIntoCup() {
  return simulateStep('Pouring into cup', 1000);
}

boilWater()
  .then(() => brewCoffee())
  .then(() => pourIntoCup())
  .then(() => {
    console.log('Coffee ready for the team!');
  })
  .catch((error) => {
    console.error('Coffee Maker Error:', error.message);
  });
