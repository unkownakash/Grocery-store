const cartItems = [];

function addItemToCart(name, price, imageUrl) {
  const item = {
    name: name,
    price: price,
    quantity: 1,
    imageUrl: imageUrl
  };

  // Check if the item is already in the cart
  const existingItemIndex = cartItems.findIndex(cartItem => cartItem.name === name);

  if (existingItemIndex !== -1) {
    // If the item is already in the cart, increase the quantity
    cartItems[existingItemIndex].quantity++;
  } else {
    // If the item is not in the cart, add it
    cartItems.push(item);
  }

  // Display the updated cart
  displayCartItems();
}

function displayCartItems() {
  const cartItemsList = document.getElementById('cartItems');
  const totalAmountElement = document.getElementById('totalAmount');

  // Clear the current content of the cart
  cartItemsList.innerHTML = '';

  // Loop through each cart item and create a list item for it
  let totalAmount = 0;
  cartItems.forEach(item => {
    const listItem = document.createElement('li');
    listItem.innerHTML = `<img src="${item.imageUrl}" alt="${item.name}" style="max-width: 50px; height: auto;"> 
                        <strong>${item.name}</strong> - $${item.price.toFixed(2)} - Quantity: ${item.quantity}`;
    cartItemsList.appendChild(listItem);

    // Calculate the total amount
    totalAmount += item.price * item.quantity;
  });

  // Update the total amount in the cart
  totalAmountElement.textContent = totalAmount.toFixed(2);
}

function generateBill() {
  // You can customize this part based on how you want to display the bill
  const billContent = cartItems.map(item => {
    return `${item.name} - $${(item.price * item.quantity).toFixed(2)} - Quantity: ${item.quantity}`;
  }).join('\n');

  alert(`Bill:\n${billContent}\n\nTotal Amount: $${document.getElementById('totalAmount').textContent}`);
}