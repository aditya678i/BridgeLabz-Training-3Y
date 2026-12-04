// Q5: Team Members Directory using jQuery DOM Traversal
$(document).ready(function () {
  // 1. Click a manager -> highlight all direct reports
  $('.manager').click(function () {
    $(this).siblings('.employee').toggleClass('highlight');
  });

  // 2. Hover on an employee -> show contact info using .next()
  $('.employee').hover(
    function () { $(this).next('.contact-info').stop(true, true).fadeIn(150); },
    function () { $(this).next('.contact-info').stop(true, true).fadeOut(150); }
  );

  // 3. Click on a department -> change background of all members using .children()
  $('.dept-title').click(function (e) {
    if ($(e.target).hasClass('toggle-team')) return;
    $(this).closest('.department').find('.team-list').children('.employee').css('background-color', '#e0e7ff');
  });

  // 4. Select random employee -> highlight sibling employees
  $('#randomEmpBtn').click(function () {
    const $emps = $('.employee');
    $emps.removeClass('sibling-highlight');
    const randomIdx = Math.floor(Math.random() * $emps.length);
    $emps.eq(randomIdx).siblings('.employee').addClass('sibling-highlight');
  });

  // 5. Collapse/expand team using .parent() and .find()
  $('.toggle-team').click(function () {
    $(this).parent().parent().find('.team-list').slideToggle(200);
  });
});
