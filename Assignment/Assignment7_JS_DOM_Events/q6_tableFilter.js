// Q6: Real-Time Table Filter Using input Event
const searchInput = document.getElementById('searchInput');
const tableRows = document.querySelectorAll('#studentTableBody tr');
const noResults = document.getElementById('noResults');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  tableRows.forEach((row) => {
    const rowText = row.textContent.toLowerCase();
    const isMatch = rowText.includes(query);
    row.style.display = isMatch ? '' : 'none';
    if (isMatch) visibleCount++;
  });

  noResults.style.display = visibleCount === 0 ? 'block' : 'none';
});
