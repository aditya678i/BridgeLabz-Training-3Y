// Q4: Special Offer Banner with jQuery Effects
$(document).ready(function () {
  let currentIndex = 0;
  const $banners = $('.banner');

  // 1. Hide specific banner
  $('#hideBtn').click(function () {
    $banners.eq(currentIndex).hide();
  });

  // 2. Show hidden banner
  $('#showBtn').click(function () {
    $banners.eq(currentIndex).show();
  });

  // 3. Slide Up/Down toggle
  $('#slideToggleBtn').click(function () {
    $banners.eq(currentIndex).slideToggle(300);
  });

  // 4. Fade In / Fade Out
  $('#fadeInBtn').click(function () {
    $banners.eq(currentIndex).fadeIn(400);
  });
  $('#fadeOutBtn').click(function () {
    $banners.eq(currentIndex).fadeOut(400);
  });

  // 5. Automatically rotate through banners every 5 seconds
  setInterval(function () {
    $banners.eq(currentIndex).fadeOut(400, function () {
      currentIndex = (currentIndex + 1) % $banners.length;
      $banners.eq(currentIndex).fadeIn(400);
    });
  }, 5000);
});
