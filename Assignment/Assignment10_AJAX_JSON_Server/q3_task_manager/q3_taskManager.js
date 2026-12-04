// Run: npx json-server --watch db.json --port 3003
const TASKS_URL = 'http://localhost:3003/tasks';

$(document).ready(function () {
  function loadTasks(queryString = '') {
    const url = queryString ? `${TASKS_URL}?${queryString}` : TASKS_URL;
    $.ajax({
      url: url,
      method: 'GET',
      success: function (tasks) {
        const html = tasks.map((t) => `
          <div class="task-item">
            <label class="${t.completed ? 'done' : ''}">
              <input type="checkbox" class="task-check" data-id="${t.id}" ${t.completed ? 'checked' : ''} />
              ${t.title}
            </label>
            <span>[${t.priority}]</span>
          </div>
        `).join('');
        $('#taskList').html(html || '<p>No tasks found.</p>');
      }
    });
  }

  loadTasks();

  $('#filterSelect').change(function () {
    loadTasks($(this).val());
  });

  $('#taskList').on('change', '.task-check', function () {
    const id = $(this).data('id');
    const completed = $(this).is(':checked');
    $.ajax({
      url: `${TASKS_URL}/${id}`,
      method: 'PATCH',
      contentType: 'application/json',
      data: JSON.stringify({ completed }),
      success: function () {
        loadTasks($('#filterSelect').val());
      }
    });
  });
});
