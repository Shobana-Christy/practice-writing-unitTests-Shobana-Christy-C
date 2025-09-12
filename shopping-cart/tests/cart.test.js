/*1. addItem 
○ Positive: Add a new item with a valid name and quantity. 
○ Negative: Add an item with a negative quantity. 
○ Edge Case: Add an item with a quantity of 0. 
2. removeItem 
○ Positive: Remove an existing item from the cart. 
○ Negative: Attempt to remove an item not in the cart. 
○ Edge Case: Remove the last item from the cart. 
3. getTotalItems 
○ Positive: Calculate the total number of items correctly. 
○ Negative: Handle an empty cart. 
○ Edge Case: Calculate with large quantities.*/


const cartFunctions = require('../cart.js');

describe("cartFunctions.addItem", function () {

    test("should add a new item with a valid name and quantity.", function () {
        let shoppingCart = [{ item: "Jean", quantity: 2 }, { item: "shirt", quantity: 3 }];
        let expected = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
            { item: "shoes", quantity: 4 }
        ];
        let received = cartFunctions.addItem(shoppingCart, "shoes", 4);
        expect(received).toStrictEqual(expected);
    });

    test("should add an item with a negative quantity.", function () {
        let shoppingCart = [
            {item : "Jean",quantity : 2},
            {item : "shirt", quantity : 3}
        ];
        let expected = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
        ];

        let received = cartFunctions.addItem(shoppingCart, "Handbag", -1);
        expect(received).toStrictEqual(expected);
    });

    test("should add an item with a quantity of 0.", function () {
        let shoppingCart = [
            {item : "Jean",quantity : 2},
            {item : "shirt", quantity : 3}
        ];
        let expected = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
        ];
        let received = cartFunctions.addItem(shoppingCart, "Handbag", 0);
        expect(received).toStrictEqual(expected);
    });

    test("should remove an existing item from the cart.", function () {
        let shoppingCart = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
            { item: "shoes", quantity: 4 }
        ];
        let expected = [
            { item: "shirt", quantity: 3 }, 
            { item: "shoes", quantity: 4 }
        ];
        let received = cartFunctions.removeItem(shoppingCart, "Jean");
        expect(received).toEqual(expected);
    });

    test("should attempt to remove an item not in the cart.", function () {
         let shoppingCart = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
            { item: "shoes", quantity: 4 }
        ];
        let expected = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
            { item: "shoes", quantity: 4 }
        ];
        let received = cartFunctions.removeItem(shoppingCart, "Suitcase");
        expect(received).toEqual(expected);
    });

    test("should remove the last item from the cart.", function () {
        let shoppingCart = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
            { item: "shoes", quantity: 4 }
        ];
        
        let expected = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
        ];
        let received = cartFunctions.removeItem(shoppingCart);
        expect(received).toEqual(expected);
    });

    test("should calculate the total number of items correctly.", function () {
        let shoppingCart = [
            { item: 'Jean', quantity: 2 },
            { item: "shirt", quantity: 3 }, 
            { item: "shoes", quantity: 4 }
        ];
        let expected = 9;
        let received = cartFunctions.getTotalItems(shoppingCart);
        expect(received).toEqual(expected);
    })

    test("should handle an empty cart.", function () {
        let shoppingCart = [];
        let expected = 0;
        let received = cartFunctions.getTotalItems(shoppingCart);
        expect(received).toEqual(0);
    });

    test("should calculate with large quantities.", function () {
        let shoppingCart = [{ item: "Jean", quantity: 200 }, { item: "shirt", quantity: 100 }];
        let expected = 300
        let received = cartFunctions.getTotalItems(shoppingCart);
        expect(received).toEqual(300);
    });

});

