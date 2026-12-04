// Q7: Search Courses using .keyup() and .css()
$(document).ready(function () {
  function filterCourses() {
    const query = $('#courseSearch').val().trim().toLowerCase();
    let count = 0;

    $('.course').each(function () {
      const text = $(this).text().toLowerCase();
      if (text.includes(query)) {
        $(this).show().css('background-color', query ? '#fef08a' : '#fff');
        count++;
      } else {
        $(this).hide();
      }
    });

    $('#matchCount').text(count);
  }

  // 1, 2, 3, 4. Filter on keyup
  $('#courseSearch').keyup(filterCourses);

  // 5. Clear search and reset
  $('#clearSearchBtn').click(function () {
    $('#courseSearch').val('');
    filterCourses();
  });
});
