// Q8: Order Processing Flow - Async Retry Mechanism
function submitOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) {
        resolve('Order confirmed!');
      } else {
        reject(new Error('Network timeout'));
      }
    }, 500);
  });
}

async function processOrder() {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await submitOrder();
      console.log(`Attempt ${attempt}: Success (${result})`);
      return;
    } catch (error) {
      console.log(`Attempt ${attempt}: Failed`);
    }
  }

  throw new Error('Order could not be processed');
}

(async () => {
  try {
    await processOrder();
  } catch (error) {
    console.error('Final Error:', error.message);
  }
})();
