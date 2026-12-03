// All recipe data for the app lives here. Every screen imports from this file.
//
// Prices are in Malaysian Ringgit (RM) for the stated servings, based on
// Malaysian retail prices checked in November 2026:
//   - Eggs RM14.65 per tray of 30 (KPDN PriceCatcher national average)
//   - Whole chicken about RM9.60/kg; boneless thigh/breast estimated RM13-15/kg
//   - Local white rice RM2.60/kg (government-controlled price)
//   - Salmon fillet RM79.99/kg (Lotus's, Nov 2026)
//   - White prawns about RM34.65/kg (KPDN PriceCatcher, Aug 2026)
//   - Garlic about RM9/kg, broccoli about RM12/kg, sawi/choy sum about RM6/kg
//   - Maggi 5-pack about RM5 (RM1 per packet)
// Sauces, oils, pasta, dairy and spices are estimated from typical supermarket pack prices.
// The prices below are set about 20-40% ABOVE these averages on purpose: students often
// buy at convenience stores or mini-markets, and cheap promo prices are hard to find.

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Ingredient = {
  name: string;
  qty: number; // amount needed for `recipe.servings` people
  unit: string;
  price: number; // RM for that amount
};

export type Recipe = {
  id: string;
  name: string;
  image: any; // local photo loaded with require(), like the class Profile app
  categoryId: string;
  prepMins: number;
  difficulty: Difficulty;
  servings: number; // the quantities and prices below are for this many people
  ingredients: Ingredient[];
  steps: string[];
};

export type Category = {
  id: string;
  title: string;
  maxPerServing: number | null; // null = no upper limit
  recipes: Recipe[];
};

const recipes: Recipe[] = [
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    image: require('../../assets/images/recipes/egg-fried-rice.jpg'),
    categoryId: 'under-5',
    prepMins: 15,
    difficulty: 'Easy',
    servings: 2,
    ingredients: [
      { name: 'Cooked rice', qty: 2, unit: 'cups', price: 0.7 },
      { name: 'Eggs', qty: 2, unit: 'pcs', price: 1.2 },
      { name: 'Garlic', qty: 3, unit: 'cloves', price: 0.3 },
      { name: 'Soy sauce', qty: 2, unit: 'tbsp', price: 0.4 },
      { name: 'Spring onion', qty: 1, unit: 'stalks', price: 0.5 },
      { name: 'Cooking oil', qty: 1, unit: 'tbsp', price: 0.2 },
    ],
    steps: [
      'Heat the oil in a pan and fry the chopped garlic until fragrant.',
      'Push the garlic aside, crack in the eggs and scramble lightly.',
      'Add the cold cooked rice and break up any clumps.',
      'Season with soy sauce, toss well and top with spring onion.',
    ],
  },
  {
    id: 'maggi-goreng',
    name: 'Maggi Goreng Special',
    image: require('../../assets/images/recipes/maggi-goreng.jpg'),
    categoryId: 'under-5',
    prepMins: 10,
    difficulty: 'Easy',
    servings: 1,
    ingredients: [
      { name: 'Instant noodles', qty: 1, unit: 'pack', price: 1.3 },
      { name: 'Egg', qty: 1, unit: 'pcs', price: 0.6 },
      { name: 'Choy sum', qty: 2, unit: 'stalks', price: 1.0 },
      { name: 'Chilli sauce', qty: 1, unit: 'tbsp', price: 0.3 },
      { name: 'Garlic', qty: 2, unit: 'cloves', price: 0.2 },
    ],
    steps: [
      'Boil the noodles for 2 minutes, drain and keep the seasoning packet.',
      'Fry the garlic, then add the choy sum and cook until just soft.',
      'Add the noodles, seasoning and chilli sauce and toss on high heat.',
      'Push the noodles aside, fry the egg in the gap, then mix everything together.',
    ],
  },
  {
    id: 'rice-cooker-chicken-rice',
    name: 'Rice Cooker Chicken Rice',
    image: require('../../assets/images/recipes/chicken-rice.jpg'),
    categoryId: 'under-10',
    prepMins: 40,
    difficulty: 'Easy',
    servings: 2,
    ingredients: [
      { name: 'Rice', qty: 1.5, unit: 'cups', price: 1.0 },
      { name: 'Chicken thigh', qty: 2, unit: 'pcs', price: 8.0 },
      { name: 'Ginger', qty: 1, unit: 'inch', price: 0.5 },
      { name: 'Garlic', qty: 4, unit: 'cloves', price: 0.4 },
      { name: 'Sesame oil', qty: 1, unit: 'tbsp', price: 0.6 },
      { name: 'Soy sauce', qty: 2, unit: 'tbsp', price: 0.4 },
      { name: 'Cucumber', qty: 0.5, unit: 'pcs', price: 1.0 },
    ],
    steps: [
      'Wash the rice and add it to the rice cooker with the usual amount of water.',
      'Stir in the sesame oil, sliced ginger and smashed garlic.',
      'Season the chicken with soy sauce and lay it on top of the rice.',
      'Cook on the normal setting, then slice the chicken and serve with cucumber.',
    ],
  },
  {
    id: 'aglio-olio',
    name: 'Prawn Aglio Olio',
    image: require('../../assets/images/recipes/aglio-olio.webp'),
    categoryId: 'under-10',
    prepMins: 20,
    difficulty: 'Medium',
    servings: 2,
    ingredients: [
      { name: 'Spaghetti', qty: 200, unit: 'g', price: 3.0 },
      { name: 'Prawns', qty: 150, unit: 'g', price: 6.8 },
      { name: 'Garlic', qty: 6, unit: 'cloves', price: 0.5 },
      { name: 'Olive oil', qty: 3, unit: 'tbsp', price: 3.2 },
      { name: 'Chilli flakes', qty: 1, unit: 'tsp', price: 0.5 },
      { name: 'Parsley', qty: 1, unit: 'handful', price: 1.5 },
    ],
    steps: [
      'Cook the spaghetti in salted water. Keep half a cup of the pasta water.',
      'Gently fry sliced garlic and chilli flakes in olive oil until golden.',
      'Add the prawns and cook for 2 to 3 minutes until pink.',
      'Toss in the spaghetti with a splash of pasta water and the parsley.',
    ],
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    image: require('../../assets/images/recipes/butter-chicken.jpg'),
    categoryId: 'treat',
    prepMins: 45,
    difficulty: 'Medium',
    servings: 2,
    ingredients: [
      { name: 'Chicken breast', qty: 400, unit: 'g', price: 7.2 },
      { name: 'Butter', qty: 50, unit: 'g', price: 3.0 },
      { name: 'Tomato puree', qty: 200, unit: 'g', price: 3.5 },
      { name: 'Cooking cream', qty: 100, unit: 'ml', price: 3.8 },
      { name: 'Onion', qty: 1, unit: 'pcs', price: 0.6 },
      { name: 'Garlic', qty: 4, unit: 'cloves', price: 0.4 },
      { name: 'Garam masala', qty: 2, unit: 'tsp', price: 1.0 },
      { name: 'Basmati rice', qty: 1, unit: 'cup', price: 2.0 },
    ],
    steps: [
      'Start the rice cooking first.',
      'Brown the chicken pieces in half the butter, then set aside.',
      'Fry the onion and garlic in the rest of the butter, add garam masala.',
      'Add tomato puree and simmer for 10 minutes.',
      'Stir in the cream and chicken and simmer until the chicken is cooked through.',
    ],
  },
  {
    id: 'salmon-teriyaki',
    name: 'Salmon Teriyaki',
    image: require('../../assets/images/recipes/salmon-teriyaki.webp'),
    categoryId: 'treat',
    prepMins: 25,
    difficulty: 'Medium',
    servings: 1,
    ingredients: [
      { name: 'Salmon fillet', qty: 150, unit: 'g', price: 16.5 },
      { name: 'Teriyaki sauce', qty: 3, unit: 'tbsp', price: 1.5 },
      { name: 'Rice', qty: 0.75, unit: 'cup', price: 0.5 },
      { name: 'Broccoli', qty: 100, unit: 'g', price: 1.8 },
      { name: 'Sesame seeds', qty: 1, unit: 'tsp', price: 0.3 },
    ],
    steps: [
      'Cook the rice and steam or boil the broccoli.',
      'Pan-fry the salmon skin side down for 4 minutes, then flip.',
      'Pour in the teriyaki sauce and let it bubble until sticky.',
      'Serve over rice with broccoli and a sprinkle of sesame seeds.',
    ],
  },
];

// Price bands are per serving. Each recipe's categoryId must match its cost.
export const categories: Category[] = [
  { id: 'under-5', title: 'Under RM5', maxPerServing: 5, recipes: [] },
  { id: 'under-10', title: 'Under RM10', maxPerServing: 10, recipes: [] },
  { id: 'treat', title: 'Treat Yourself', maxPerServing: null, recipes: [] },
].map((category) => ({
  ...category,
  recipes: recipes.filter((recipe) => recipe.categoryId === category.id),
}));

// Returns undefined when the id doesn't exist, so the Detail screen can show
// a "Recipe not found" message instead of crashing.
export function getRecipeById(id: string | undefined): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}

export function getCategoryTitle(categoryId: string): string {
  return categories.find((category) => category.id === categoryId)?.title ?? '';
}

// Total cost of a recipe, scaled to the given number of servings.
export function getTotalCost(recipe: Recipe, servings: number = recipe.servings): number {
  const scale = servings / recipe.servings;
  return recipe.ingredients.reduce((sum, item) => sum + item.price * scale, 0);
}

export function getCostPerServing(recipe: Recipe): number {
  return getTotalCost(recipe) / recipe.servings;
}

export function formatRM(amount: number): string {
  return `RM${amount.toFixed(2)}`;
}

// Shows a quantity without long decimals: 2 -> "2", 1.5 -> "1.5", 0.375 -> "0.38"
export function formatQty(qty: number): string {
  return String(Number(qty.toFixed(2)));
}

// ---------- Metric / Imperial conversion ----------
// Count units (eggs, cloves, stalks...) stay the same in both systems.
// Each entry: unit in the data -> [new unit, multiply by]
const toMetric: { [unit: string]: [string, number] } = {
  cup: ['ml', 240],
  cups: ['ml', 240],
  tbsp: ['ml', 15],
  tsp: ['ml', 5],
  inch: ['cm', 2.5],
};

const toImperial: { [unit: string]: [string, number] } = {
  g: ['oz', 1 / 28.35],
  ml: ['fl oz', 1 / 29.57],
};

// Singular form for when the amount is exactly 1, e.g. "1 cup" not "1 cups"
const singular: { [unit: string]: string } = {
  cups: 'cup',
  pcs: 'pc',
  cloves: 'clove',
  stalks: 'stalk',
};

// Returns the amount and unit to display, e.g. (2, 'cups', 'metric') -> "480 ml"
export function formatAmount(qty: number, unit: string, system: 'metric' | 'imperial'): string {
  const table = system === 'metric' ? toMetric : toImperial;
  const conversion = table[unit];

  if (conversion) {
    const converted = qty * conversion[1];
    // round to whole numbers for ml/cm, one decimal place for oz / fl oz
    const rounded = conversion[0] === 'ml' || conversion[0] === 'cm'
      ? Math.round(converted)
      : Math.round(converted * 10) / 10;
    return `${rounded} ${conversion[0]}`;
  }

  // no conversion needed (count units, or already in the chosen system)
  const shownUnit = qty === 1 && singular[unit] ? singular[unit] : unit;
  return `${formatQty(qty)} ${shownUnit}`;
}
