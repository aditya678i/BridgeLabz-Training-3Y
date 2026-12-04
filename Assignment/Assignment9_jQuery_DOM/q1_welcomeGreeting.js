// Q1: Welcome Page Greeting using jQuery
$(document).ready(function () {
  // 1. Display personalized greeting based on time of day
  const hour = new Date().getHours();
  let timeGreeting = 'Good Evening!';
  if (hour < 12) timeGreeting = 'Good Morning!';
  else if (hour < 17) timeGreeting = 'Good Afternoon!';

  $('#greetingText').text(`${timeGreeting} Welcome, Visitor!`);

  // 2. Change greeting text to a motivational quote
  $('#changeGreetingBtn').click(function () {
    $('#greetingText').text('“Code is like humor. When you have to explain it, it’s bad.”');
  });

  // 3. Toggle visibility of welcome message
  $('#toggleWelcomeBtn').click(function () {
    $('#welcomeMessage').toggle();
  });

  // 4. Show an alert when greeting is clicked
  $('#greetingText').click(function () {
    alert($(this).text());
  });
});
