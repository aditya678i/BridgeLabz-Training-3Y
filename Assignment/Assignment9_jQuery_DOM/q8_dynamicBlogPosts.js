// Q8: Dynamic Blog Posts using jQuery DOM manipulation
$(document).ready(function () {
  let postCounter = 6;

  // 1. Append new post
  $('#addPostBtn').click(function () {
    $('#blogList').append(`<article class="post">New Blog Post #${postCounter++}</article>`);
  });

  // 2. Prepend featured post
  $('#prependPostBtn').click(function () {
    $('#blogList').prepend(`<article class="post">⭐ Featured: Modern Web Trends</article>`);
  });

  // 3. Remove last post
  $('#removeLastBtn').click(function () {
    $('#blogList .post').last().remove();
  });

  // 4. Add tags using .before()
  $('#addTagsBtn').click(function () {
    $('.post').each(function () {
      if (!$(this).prev().hasClass('tag')) {
        $(this).before('<span class="tag">#Tech</span>');
      }
    });
  });

  // 5. Highlight posts containing keyword "AI"
  $('#highlightBtn').click(function () {
    $('.post').each(function () {
      if ($(this).text().includes('AI')) {
        $(this).css('background-color', '#fef08a');
      }
    });
  });
});
