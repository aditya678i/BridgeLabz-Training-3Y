// Run: npx json-server --watch db.json --port 3006
const USERS_URL = 'http://localhost:3006/users';
const registerForm = document.getElementById('registerForm');
const statusMsg = document.getElementById('statusMsg');

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('nameInput').value.trim();
  const email = document.getElementById('emailInput').value.trim();

  try {
    // Check if email already exists
    const checkRes = await axios.get(`${USERS_URL}?email=${encodeURIComponent(email)}`);
    if (checkRes.data.length > 0) {
      statusMsg.style.color = 'red';
      statusMsg.textContent = 'Email already registered.';
      return;
    }

    // Submit new user via Axios POST
    await axios.post(USERS_URL, { name, email });
    statusMsg.style.color = 'green';
    statusMsg.textContent = 'User registered successfully!';
    registerForm.reset();
  } catch (err) {
    statusMsg.style.color = 'red';
    statusMsg.textContent = 'Error connecting to server. Make sure JSON Server is running on port 3006.';
  }
});
