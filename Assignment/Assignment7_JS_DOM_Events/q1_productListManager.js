// Q1: Dynamic Product List Manager using Event Delegation
const productInput = document.getElementById('productInput');
const addProductBtn = document.getElementById('addProductBtn');
const productList = document.getElementById('productList');

// Add a new product item to the list
function addProduct() {
  const productName = productInput.value.trim();
  if (!productName) return;

  const listItem = document.createElement('li');
  listItem.innerHTML = `
    <span class="product-name">${productName}</span>
    <div class="actions">
      <button class="edit-btn">Edit</button>
      <button class="delete-btn danger">Delete</button>
    </div>
  `;
  productList.appendChild(listItem);
  productInput.value = '';
}

addProductBtn.addEventListener('click', addProduct);
productInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') addProduct();
});

// Save inline edit when clicking outside or pressing Enter
function saveActiveEdit(listItem) {
  const editInput = listItem.querySelector('.edit-input');
  if (!editInput) return;

  const updatedName = editInput.value.trim() || editInput.dataset.original;
  const nameSpan = document.createElement('span');
  nameSpan.className = 'product-name';
  nameSpan.textContent = updatedName;

  listItem.replaceChild(nameSpan, editInput);
  listItem.querySelector('.edit-btn').textContent = 'Edit';
  delete listItem.dataset.editing;
}

// Event delegation on parent <ul> for Edit and Delete buttons
productList.addEventListener('click', (event) => {
  const target = event.target;
  const listItem = target.closest('li');
  if (!listItem) return;

  if (target.classList.contains('delete-btn')) {
    listItem.remove();
  } else if (target.classList.contains('edit-btn')) {
    if (listItem.dataset.editing === 'true') {
      saveActiveEdit(listItem);
    } else {
      const nameSpan = listItem.querySelector('.product-name');
      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.className = 'edit-input';
      editInput.value = nameSpan.textContent;
      editInput.dataset.original = nameSpan.textContent;

      listItem.replaceChild(editInput, nameSpan);
      target.textContent = 'Save';
      listItem.dataset.editing = 'true';
      editInput.focus();
    }
  }
});

// Auto-save edit mode if user clicks outside the edited item
document.addEventListener('click', (event) => {
  const activeEditItem = productList.querySelector('li[data-editing="true"]');
  if (activeEditItem && !activeEditItem.contains(event.target)) {
    saveActiveEdit(activeEditItem);
  }
});
