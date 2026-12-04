// Q10: The Final Delivery - Async Pipeline Debugger
function runStage(message) {
  const delay = 1000 + Math.floor(Math.random() * 1000); // 1-2s random delay
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 10% chance of failure per stage
      if (Math.random() < 0.1) {
        reject(new Error(`Failed at: ${message}`));
      } else {
        console.log(message);
        resolve();
      }
    }, delay);
  });
}

/*
 * Async Behavior & Event Loop Control Flow:
 * Each 'await' pauses runPipeline() and yields control back to the Event Loop.
 * When the timer completes, its Promise resolves and schedules the continuation
 * of runPipeline() as a microtask, ensuring sequential execution without blocking.
 */
async function runPipeline() {
  console.log('Start Pipeline');
  try {
    await runStage('Step 1: Order taken');
    await runStage('Step 2: Food prepared');
    await runStage('Step 3: Package ready');
    await runStage('Step 4: Out for delivery');
    console.log('Delivery completed!');
  } catch (error) {
    console.error('Pipeline failed!', error.message);
  }
}

runPipeline();
