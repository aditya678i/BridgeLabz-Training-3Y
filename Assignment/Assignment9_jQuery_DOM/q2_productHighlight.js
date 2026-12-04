// Q2: Product Highlight using jQuery
$(document).ready(function () {
  // 4. Apply different styles to discounted products using attribute selector
  $('.product-card[data-discount="true"]').css('border-left', '5px solid #16a34a');

  // 1 & 5. Click on product -> highlight background & alert if out of stock
  $('.product-card').click(function () {
    $('.product-card').removeClass('highlighted');
    $(this).addClass('highlighted');

    if ($(this).data('stock') === 'out') {
      alert('Sorry, this product is currently out of stock!');
    }
  });

  // 2. Hover over product -> show additional details
  $('.product-card').hover(
    function () { $(this).find('.details').stop(true, true).slideDown(150); },
    function () { $(this).find('.details').stop(true, true).slideUp(150); }
  );

  // 3. Clicking Favorite icon toggles "selected" class
  $('.fav-btn').click(function (event) {
    event.stopPropagation();
    $(this).toggleClass('selected');
  });
});
