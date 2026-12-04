// Run: npx json-server --watch db.json --port 3005
const TIMETABLE_URL = 'http://localhost:3005/timetable';
const daySelect = document.getElementById('daySelect');
const container = document.getElementById('timetableContainer');

async function fetchTimetable(day) {
  try {
    const res = await fetch(`${TIMETABLE_URL}?day=${encodeURIComponent(day)}`);
    const classes = await res.json();

    if (!classes || classes.length === 0) {
      container.innerHTML = '<p>No classes today.</p>';
      return;
    }

    container.innerHTML = classes.map((c) => `
      <div class="class-card">
        <strong>${c.subject}</strong><br/>
        Faculty: ${c.faculty}<br/>
        Time: ${c.time}
      </div>
    `).join('');
  } catch (err) {
    container.innerHTML = '<p style="color:red;">Error loading timetable. Start JSON Server on port 3005.</p>';
  }
}

daySelect.addEventListener('change', () => fetchTimetable(daySelect.value));
fetchTimetable(daySelect.value);
