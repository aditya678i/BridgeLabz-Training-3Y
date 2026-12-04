// Run: npx json-server --watch db.json --port 3004
const BASE_URL = 'http://localhost:3004';

async function loadDashboard() {
  const endpoints = ['/users', '/orders', '/products'];
  const elementIds = ['usersCount', 'ordersCount', 'productsCount'];

  const requests = endpoints.map((ep) =>
    fetch(`${BASE_URL}${ep}`).then((res) => {
      if (!res.ok) throw new Error('API Error');
      return res.json();
    })
  );

  const results = await Promise.allSettled(requests);
  let hasFailure = false;

  results.forEach((result, index) => {
    const el = document.getElementById(elementIds[index]);
    el.classList.remove('skeleton');
    if (result.status === 'fulfilled') {
      el.textContent = result.value.length;
    } else {
      el.textContent = '--';
      hasFailure = true;
    }
  });

  if (hasFailure) {
    document.getElementById('warningMsg').style.display = 'block';
  }
}

loadDashboard();
