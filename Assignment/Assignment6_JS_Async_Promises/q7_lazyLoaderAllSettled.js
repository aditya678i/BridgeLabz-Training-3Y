// Q7: The Lazy Loader - Promise.allSettled() Practice
function loadProfile() {
  return new Promise((resolve) => setTimeout(() => resolve('Profile Loaded'), 2000));
}

function loadPosts() {
  return new Promise((resolve, reject) =>
    setTimeout(() => reject(new Error('Posts failed to load')), 1500)
  );
}

function loadMessages() {
  return new Promise((resolve) => setTimeout(() => resolve('Messages Loaded'), 1000));
}

async function loadDashboard() {
  const startTime = Date.now();
  const results = await Promise.allSettled([loadProfile(), loadPosts(), loadMessages()]);
  const endTime = Date.now();

  const modules = ['Profile', 'Posts', 'Messages'];
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      console.log(`✅ ${modules[index]}: ${result.value}`);
    } else {
      console.log(`❌ ${modules[index]}: ${result.reason.message}`);
    }
  });

  console.log(`Total time taken: ${endTime - startTime}ms`);
}

loadDashboard();
