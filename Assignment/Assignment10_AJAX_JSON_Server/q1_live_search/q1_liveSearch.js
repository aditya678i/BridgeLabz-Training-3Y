// Run: npx json-server --watch db.json --port 3001
const API_URL = 'http://localhost:3001/products';

$(document).ready(function () {
  function fetchProducts(query = '') {
    $('#loading').show();
    $.ajax({
      url: `${API_URL}?q=${encodeURIComponent(query)}`,
      method: 'GET',
      success: function (data) {
        $('#loading').hide();
        if (!data || data.length === 0) {
          $('#results').html('<p>No products found</p>');
          return;
        }
        const html = data.map((p) => `
          <div class="product">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <strong>${p.name}</strong><br/>
              <span>₹${p.price}</span>
            </div>
          </div>
        `).join('');
        $('#results').html(html);
      },
      error: function () {
        $('#loading').hide();
        $('#results').html('<p style="color:red;">Error fetching products. Make sure JSON Server is running on port 3001.</p>');
      }
    });
  }

  fetchProducts();

  $('#searchInput').on('input', function () {
    fetchProducts($(this).val().trim());
  });
});
