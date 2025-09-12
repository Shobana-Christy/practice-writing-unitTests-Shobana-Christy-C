/**1. addItem(cart, item, quantity): Adds an item to the cart. 
2. removeItem(cart, item): Removes an item from the cart. 
3. getTotalItems(cart): Returns the total number of items in the cart. */



function addItem(cart, item, quantity) {
  //if quatity less than or 0 
  if (quantity <= 0)
    return cart;

  let index = cart.findIndex(i => i.item.toLowerCase().trim() === item.toLowerCase().trim());
  if (index > -1) {
    cart[index].quantity += quantity;
    // console.log(cart);
  } else {
    cart.push({ item: item, quantity: quantity });
    // console.log(cart);
  }
  return cart;
}

function removeItem(cart, item) {
  if (!item || cart.length === 0) {
    cart.pop();
    return cart;
  }
  // find indx of item
  let index = cart.findIndex(i => i.item.toLowerCase().trim() === item.toLowerCase().trim());
  if (index > -1) {
    // use splice to remove
    cart.splice(index, 1);
    return cart;
  }
  return cart;
}

function getTotalItems(cart) {
  // let total = 0;
  // for(i of cart){
  //   total += i.quantity;
  // }

  let totalQuantity = cart.reduce((total, obj) => {
    total += obj.quantity;
    return total;
  }, 0);
  return totalQuantity;

}
//  let shoppingcart = [];
// console.log(`${addItem(shoppingcart, " Jean", -1)} added -1 to the quantity`)
// console.log(`${addItem(shoppingcart, " Jean", 0)} added 0 to the quantity`);
// console.log(addItem(shoppingcart, " T-shirts", 5));
// console.log(getTotalItems(shoppingcart));
// console.log(addItem(shoppingcart, " T-shirts", 3));
// console.log(getTotalItems(shoppingcart));
// console.log(addItem(shoppingcart, " Jeans", 4));
// console.log(getTotalItems(shoppingcart));
// console.log(addItem(shoppingcart, "shoes", 3));
// console.log(getTotalItems(shoppingcart));
// console.log(addItem(shoppingcart, "hand Bags", 2));
// console.log(getTotalItems(shoppingcart));
// console.log(removeItem(shoppingcart, "Jeans"));
// console.log(removeItem(shoppingcart, " T-shirts", 5));
// console.log(getTotalItems(shoppingcart));

// console.log(shoppingcart);

module.exports = {
  addItem,
  removeItem,
  getTotalItems
};
