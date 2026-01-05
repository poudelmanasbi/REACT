
let fruits = ["apple", "banana", "mango"];
console.log("Original:", fruits);

// Add "orange"
fruits = [...fruits, "orange"];
console.log("After adding orange:", fruits);

// Remove first item
fruits = fruits.slice(1);
console.log("After removing first item:", fruits);

// Remove last item
fruits = fruits.slice(0, -1);
console.log("After removing last item:", fruits);
// if want to remove first and last item then slice(1,-1);

// const [fruits, setFruits] = useState(["apple", "banana"]);

// const addFruit = () => setFruits([...fruits, "orange"]);

// const updateBanana = () =>
//   setFruits(fruits.map(fruit => fruit === "banana" ? "grape" : fruit));

// const removeApple = () =>
//   setFruits(fruits.filter(fruit => fruit !== "apple"));

