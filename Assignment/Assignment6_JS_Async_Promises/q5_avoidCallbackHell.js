// Q5: Frontend Rush - Avoiding Callback Hell

// --- 1. Nested Callbacks (Callback Hell) ---
function runStageCallback(stage, cb) {
  setTimeout(() => {
    console.log(`[Callback] Stage: ${stage}`);
    cb();
  }, 1000);
}

// --- 2. Refactored with async/await ---
function runStagePromise(stage) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`[Async/Await] Stage: ${stage}`);
      resolve();
    }, 1000);
  });
}

/*
 * Why async/await improves readability:
 * It flattens deeply nested callbacks ("pyramid of doom") into clean,
 * top-to-bottom synchronous-looking code that is much easier to read and debug.
 */
async function runBuildPipeline() {
  await runStagePromise('design');
  await runStagePromise('build');
  await runStagePromise('test');
  await runStagePromise('deploy');
  await runStagePromise('celebrate');
  console.log('Build pipeline finished!');
}

// Run the async/await pipeline
runBuildPipeline();
