// Run: npx json-server --watch db.json --port 3002
const EMP_URL = 'http://localhost:3002/employees';
const employeeList = document.getElementById('employeeList');
const errorBox = document.getElementById('errorBox');

function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', EMP_URL, true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const employees = JSON.parse(xhr.responseText);
      renderEmployees(employees);
    } else {
      errorBox.textContent = 'Failed to load employees.';
    }
  };
  xhr.onerror = () => { errorBox.textContent = 'Network error. Start JSON Server on port 3002.'; };
  xhr.send();
}

function renderEmployees(employees) {
  employeeList.innerHTML = employees.map((emp) => `
    <div class="emp-row" data-id="${emp.id}">
      <span><strong>${emp.name}</strong> <span class="badge ${emp.status}">${emp.status}</span></span>
      <button onclick="toggleStatus(${emp.id}, '${emp.status}', this)">Toggle Status</button>
    </div>
  `).join('');
}

function toggleStatus(id, currentStatus, btn) {
  errorBox.textContent = '';
  const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
  const row = btn.closest('.emp-row');
  const badge = row.querySelector('.badge');

  // Optimistic UI update
  badge.textContent = newStatus;
  badge.className = `badge ${newStatus}`;
  btn.setAttribute('onclick', `toggleStatus(${id}, '${newStatus}', this)`);

  const xhr = new XMLHttpRequest();
  xhr.open('PATCH', `${EMP_URL}/${id}`, true);
  xhr.setRequestHeader('Content-Type', 'application/json');
  xhr.onload = function () {
    if (xhr.status < 200 || xhr.status >= 300) {
      revertUI();
    }
  };
  xhr.onerror = revertUI;
  xhr.send(JSON.stringify({ status: newStatus }));

  function revertUI() {
    badge.textContent = currentStatus;
    badge.className = `badge ${currentStatus}`;
    btn.setAttribute('onclick', `toggleStatus(${id}, '${currentStatus}', this)`);
    errorBox.textContent = 'Failed to update status. Reverted UI.';
  }
}

loadEmployees();
