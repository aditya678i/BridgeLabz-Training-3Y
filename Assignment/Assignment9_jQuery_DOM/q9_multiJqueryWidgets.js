// Q9: Multi-jQuery Widgets using jQuery.noConflict()
// jqV1 = jQuery 2.2.4, jqV2 = jQuery 3.7.1

jqV1(document).ready(function ($) {
  // 1. Version 1 handles carousel slider rotation
  let idx = 0;
  const $slides = $('.slide');
  setInterval(function () {
    $slides.eq(idx).removeClass('active');
    idx = (idx + 1) % $slides.length;
    $slides.eq(idx).addClass('active');
  }, 3000);

  // 3. Version 1 highlights active widget
  $('.widget').click(function () {
    $('.widget').removeClass('active-widget');
    $(this).addClass('active-widget');
  });
});

jqV2(document).ready(function ($) {
  // 2. Version 2 manages modal popups for notifications
  $('#openModalBtn').click(function () {
    $('#notifyModal').css('display', 'flex');
  });
  $('#closeModalBtn').click(function () {
    $('#notifyModal').hide();
  });

  // 4. Version 2 attaches hover tooltip behavior
  $('.widget').hover(
    function () { $(this).css('font-weight', 'bold'); },
    function () { $(this).css('font-weight', 'normal'); }
  );
});
