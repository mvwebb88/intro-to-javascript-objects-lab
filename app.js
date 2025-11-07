// ==== Base game object pasted from prompt ====
const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
};

// Minimal Pokémon dataset for the lab (starters + evolutions + Arcanine)
const pokemon = [
  { number: 1,  name: "Bulbasaur",   type: "grass",    hp: 45, starter: true  },
  { number: 2,  name: "Ivysaur",     type: "grass",    hp: 60, starter: false },
  { number: 4,  name: "Charmander",  type: "fire",     hp: 39, starter: true  },
  { number: 5,  name: "Charmeleon",  type: "fire",     hp: 58, starter: false },
  { number: 7,  name: "Squirtle",    type: "water",    hp: 44, starter: true  },
  { number: 8,  name: "Wartortle",   type: "water",    hp: 59, starter: false },
  { number: 25, name: "Pikachu",     type: "electric", hp: 35, starter: true  },
  { number: 26, name: "Raichu",      type: "electric", hp: 60, starter: false },
  { number: 59, name: "Arcanine",    type: "fire",     hp: 90, starter: false },
];


// ===================== Provided Lab Text & Exercises =====================

/*
Exercise 1
Spend some time inspecting the pokemon array by running the following command:

Copy
console.dir(pokemon, { maxArrayLength: null })
In this lab, we’re using a method you might be unfamiliar with: console.dir(). We’re using it here so that you can see all of the Pokemon in the console. Normally, both console.dir() and console.log() show only the first 100 items in an array. However, by using { maxArrayLength: null } with console.dir(), we can display every item in the array. This specific option isn’t available with console.log(), making console.dir() the necessary choice for the full visibility needed in this lab.

Take note of the shape of the data here. Each Pokemon object in the array has the following properties:

Number: A number between 1 and 151.
Name: A string representing the Pokémon’s name.
Type: A string indicating the Pokémon’s type.
HP (Hit Points): A numerical value representing the Pokémon’s health.
Starter: A boolean indicating whether the Pokémon is a starter.
There’s some game-specific terminology here, if you’re new to Pokémon, here’s an explanation of the terms used in the game:

Number: Each Pokémon has a unique number as its identifier.
Type: This refers to a Pokémon’s primary abilities. While Pokémon can have multiple types, we’re focusing on their primary type here for simplicity.
Hit Points (HP): This is a measure of a Pokémon’s health, expressed in a numerical value.
Starter Pokémon: At the beginning of the game, players choose a starting Pokémon. In our data, starter Pokémon are marked with a starter property set to true.
The starter Pokémon options are:

Pokémon 1: Bulbasaur
Pokémon 4: Charmander
Pokémon 7: Squirtle
Pokémon 25: Pikachu
When you’ve completed your inspection of the data, you can comment out the console.dir() method and use console.log() to log JUST the name of the Pokemon with the number 59 using the index of the Pokemon in the array. Feel free to uncomment the console.dir() as needed to help you complete the rest of the lab.
*/

// Inspect full dataset (uncomment as needed)
// console.dir(pokemon, { maxArrayLength: null });

// Use the index of the Pokémon in the array to log #59’s name.
// We'll locate the index programmatically, then access by index (still “using the index”).
const idx59 = pokemon.findIndex(p => p.number === 59);
console.log("Exercise 1:", pokemon[idx59].name);


/*
Exercise 2
Next, add the following console.log:

Run the following:

Copy
console.log(game)
Take a moment to familiarize yourself with the game object being logged. It has four properties: party, gyms, and items. All of these hold or will hold an array of objects.

As you move through the exercises:

game.party will hold an array of Pokemon objects that will be retrieved from the pokemon array we reviewed in Exercise 1. These are Pokemon that you have caught!
game.gyms holds an array of objects, each representing a gym (checkpoints placed throughout the game). Note the completed boolean property on each. This will be important later.
game.items holds an array of objects, each representing an item in a player’s inventory.
When you’ve completed your inspection of the data, you can comment out the console.log and move on to Exercise 3. Feel free to uncomment the console.log as needed to help you complete the rest of the lab.
*/

console.log("Exercise 2:", game);


/*
Exercise 3
1. Add a new property to the `game` object. Let's call it "difficulty".
2. Choose a value for "difficulty" that you think fits the game. Ex: "Easy", "Med" or "Hard". How would you assign it?


Solve Exercise 3 here:
*/

game.difficulty = "Medium";
console.log("Exercise 3:", game);


/*
Exercise 4
1. Select a starter Pokémon from the `pokemon` array. Remember, a starter Pokémon's `starter` property is true.
2. Add this Pokémon to the `game.party` array. Which array method will you use to add them?


Solve Exercise 4 here:
*/

const starterPokemon = pokemon.find(p => p.starter === true);
game.party.push(starterPokemon);
console.log("Exercise 4 (party):", game.party);


/*
Exercise 5
1. Choose three more Pokémon from the `pokemon` array and add them to your party.
2. Consider different attributes like 'type' or 'HP' for your selection. Which array method will you use to add them?


Solve Exercise 5 here:
*/

const charmander = pokemon.find(p => p.name === "Charmander");
const squirtle   = pokemon.find(p => p.name === "Squirtle");
const arcanine   = pokemon.find(p => p.name === "Arcanine");
game.party.push(charmander, squirtle, arcanine);
console.log("Exercise 5 (party):", game.party);



/*
Exercise 6
1. Set the `completed` property to true for gyms with a difficulty below 3.
2. Think about how you'd loop through the `gyms` array to check and update the `completed` property.


Solve Exercise 6 here:
*/

game.gyms.forEach(gym => {
  if (gym.difficulty < 3) gym.completed = true;
});
console.log("Exercise 6 (gyms):", game.gyms);


/*
Exercise 7
1. Evolve the starter Pokémon you added to your party earlier. Each starter Pokémon evolves into a specific one.
2. How would you replace the current starter Pokémon in your party with its evolved form?

Hint: 
  - Pokemon 1: Bulbasaur evolves into Pokemon 2: Ivysaur
  - Pokemon 4: Charmander evolves into Pokemon 5: Charmeleon
  - Pokemon 7: Squirtle evolves into Pokemon 8: Wartortle
  - Pokemon 25: Pikachu evolves into Pokemon 26: Raichu

More Hints: The existing starter Pokemon will be *replaced* in your party with the Pokemon it evolved into. When working with an array of objects, the splice() array method is ideal for replacing one element with another. 


Solve Exercise 7 here:
*/

const evolutionMap = { 1: 2, 4: 5, 7: 8, 25: 26 };
const starterIdx = game.party.findIndex(p => p && p.starter === true);
if (starterIdx !== -1) {
  const currentStarter = game.party[starterIdx];
  const evoNum = evolutionMap[currentStarter.number];
  let evolved = pokemon.find(p => p.number === evoNum);
  // Guard: if not present in dataset, create a minimal one so splice never inserts undefined
  if (!evolved) {
    const namesByNum = { 2: "Ivysaur", 5: "Charmeleon", 8: "Wartortle", 26: "Raichu" };
    evolved = {
      number: evoNum,
      name: namesByNum[evoNum] ?? `Pokemon ${evoNum}`,
      type: currentStarter.type,
      hp: currentStarter.hp + 10,
      starter: false,
    };
    pokemon.push(evolved);
  }
  game.party.splice(starterIdx, 1, evolved);
}
console.log("Exercise 7 (party evolved):", game.party);

// Visit the MDN docs to learn more about the splice() method.

/*
Exercise 8
1. Print the name of each Pokémon in your party.
2. Consider using a loop or an array method to access each Pokémon's name.

Solve Exercise 8 here:
*/

console.log("Exercise 8 (party names):");
game.party.forEach(p => console.log("-", p.name));


/*
Exercise 9
1. Can you print out all the starter Pokémon from the `pokemon` array?
2. Think about how you can identify a starter Pokémon and then log their names.


Solve Exercise 9 here:
*/

console.log("Exercise 9 (starter Pokémon names):");
pokemon
  .filter(p => p.starter === true)
  .forEach(p => console.log("-", p.name));


/*
Exercise 10
Create a method called `catchPokemon` and add it to the `game` object. You should not need to edit the original game object directly. This method should:
  - Accept an object as a parameter called `pokemonObj`
  - Add the `pokemonObj` to the `game.party` array.
  - not return anything

After writing this method, call it and pass in a Pokemon object of your choice from the `pokemon` data to catch it.

Solve Exercise 10 here:
*/

game.catchPokemon = function(pokemonObj) {
  game.party.push(pokemonObj);
  // no return
};
const toCatch10 = pokemon.find(p => p.number === 26); // Raichu, for example
game.catchPokemon(toCatch10);
console.log("Exercise 10 (party after catch):", game.party);


/*
Exercise 11
1. Copy the `catchPokemon` method that you just wrote above, and paste it below. Modify it so that it also decreases the number of pokeballs in your inventory each time you catch a Pokémon.
2. How will you find and update the quantity of pokeballs in the `game.items` array?

Tips:
For this exercise, it's okay to have a negative number of pokeballs.
After updating the method, call it and pass in a Pokemon object of your choice from the `pokemon` data to catch it.
Also, log the `game.items` array to confirm that the pokeball quantity is being decremented.

Solve Exercise 11 here:
*/

game.catchPokemon = function(pokemonObj) {
  game.party.push(pokemonObj);
  const pokeballs = game.items.find(i => i.name === "pokeball");
  if (pokeballs) pokeballs.quantity -= 1;
  // no return
};
const toCatch11 = pokemon.find(p => p.number === 5); // Charmeleon, for example
game.catchPokemon(toCatch11);
console.log("Exercise 11 (party after catch):", game.party);
console.log("Exercise 11 (items after catch):", game.items);


/*
Exercise 12
1. Similar to Exercise 6, now complete gyms with a difficulty below 6. How will you approach this?
 (change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 12 here:
*/

game.gyms.forEach(gym => {
  if (gym.difficulty < 6) gym.completed = true;
});
console.log("Exercise 12 (gyms):", game.gyms);


/*
Exercise 13
1. Create a `gymStatus` method in `game` to tally completed and incomplete gyms.
2. How will you iterate through the `gyms` array and update the tally? Remember to log the final tally.

This method should:
  - Not accept any arguments.
  - Initially create a constant `gymTally`, which is an object that has two 
    properties: `completed` and `incomplete`, both of which are initially set to 0.
  - Iterate through the objects in the `game.gyms` array and update the 
    properties on `gymTally` as follows: 
    - `completed` should count how many gyms in the array have a value of `true` 
      for their `completed` property. 
    - `incomplete` should count how many gyms in the array have a value of 
      `false` for their `completed` property.
  - Log the value of `gymTally`.
  - The method should not return anything.

For example, if five gym objects have a value of `true` on their `completed` property and three gym objects have a value of `false` on their `completed` property, the logged value would be: `{ completed: 5, incomplete: 3 }`.

Solve Exercise 13 here:
*/

game.gymStatus = function() {
  const gymTally = { completed: 0, incomplete: 0 };
  game.gyms.forEach(gym => {
    if (gym.completed) gymTally.completed += 1;
    else gymTally.incomplete += 1;
  });
  console.log("Exercise 13 (gymTally):", gymTally);
  // no return
};
game.gymStatus();


/*
Exercise 14
1. Add a `partyCount` method to `game` that counts the number of Pokémon in your party.

This method should:
  - Not accept any arguments.
  - Count the number of Pokemon in the party.
  - return the found number of Pokemon in the party.

Solve Exercise 14 here:
*/

game.partyCount = function() {
  return game.party.length;
};
console.log("Exercise 14 (partyCount):", game.partyCount());


/*
Exercise 15
1. Now, complete gyms with a difficulty below 8. Reflect on how this is similar to or different from the previous gym exercises.
(change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 15 here:
*/

game.gyms.forEach(gym => {
  if (gym.difficulty < 8) gym.completed = true;
});
console.log("Exercise 15 (gyms):", game.gyms);


/*
Exercise 16
1. Log the entire `game` object to the console. Take a moment to review the changes you've made throughout the exercises.


Solve Exercise 16 here:
*/

console.log("Exercise 16 (final game):", game);
