// Q6: Event Subscription Panel using .on() and .off()
$(document).ready(function () {
  function showStatus(text) {
    $('#statusArea').html(`<p class="msg">${text}</p>`);
  }

  // 1 & 2. Subscribe / Unsubscribe notifications
  $('#subscribeAllBtn').click(function () {
    showStatus('Notifications Enabled!');
  });
  $('#unsubscribeAllBtn').click(function () {
    showStatus('Notifications Disabled.');
  });

  // 3. Dynamically attach .on() click event to topics
  $('#topicsList').on('click', '.topic-name', function () {
    showStatus(`Subscribed to: ${$(this).text()}`);
  });

  $('#addTopicBtn').click(function () {
    const topic = $('#newTopicInput').val().trim();
    if (!topic) return;
    $('#topicsList').append(`<div class="topic"><span class="topic-name">${topic}</span><button class="remove-topic">Remove</button></div>`);
    $('#newTopicInput').val('');
    showStatus(`Added topic "${topic}"!`);
  });

  // 4 & 5. Remove specific subscription and detach .off() event
  $('#topicsList').on('click', '.remove-topic', function () {
    const $row = $(this).closest('.topic');
    const name = $row.find('.topic-name').text();
    $row.off();
    $row.remove();
    showStatus(`Removed subscription: ${name}`);
  });
});
