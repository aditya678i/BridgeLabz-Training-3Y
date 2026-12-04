// Q4: DevOps Delay - Async Timeout Race (Promise.all & Promise.race)
function deployServer(name, delayMs) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error(`${name} deployment failed!`));
      } else {
        resolve(`${name} deployed in ${delayMs / 1000}s`);
      }
    }, delayMs);
  });
}

const serverA = deployServer('Server A', 2000);
const serverB = deployServer('Server B', 3000);

Promise.race([serverA, serverB])
  .then((fastest) => console.log('Fastest response:', fastest))
  .catch((err) => console.error('Race Error:', err.message));

Promise.all([serverA, serverB])
  .then(() => console.log('Deployment completed for all servers'))
  .catch((err) => console.error('Deployment Error:', err.message));
