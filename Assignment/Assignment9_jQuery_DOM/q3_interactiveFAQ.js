// Q3: Interactive FAQ using jQuery
$(document).ready(function () {
  // 1. Click on question -> toggle answer visibility
  $('.faq-question').click(function () {
    $(this).next('.faq-answer').slideToggle(200);
  });

  // 2. Hover -> change question color
  $('.faq-question').hover(
    function () { $(this).css('color', '#4f46e5'); },
    function () { $(this).css('color', '#000'); }
  );

  // 3. Double-click question -> collapse all answers
  $('.faq-question').dblclick(function () {
    $('.faq-answer').slideUp(200);
  });

  // 4. Focus on answer input -> highlight parent question
  $('.faq-answer input').focus(function () {
    $(this).closest('.faq-item').find('.faq-question').css('background-color', '#fef08a');
  });

  // 5. Blur from input -> reset background color
  $('.faq-answer input').blur(function () {
    $(this).closest('.faq-item').find('.faq-question').css('background-color', 'transparent');
  });
});
