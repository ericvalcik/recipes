export type Ingredient = {
  qty: number;
  unit: string;
  name: string;
  note?: string;
  scale?: false;
};

export type Step = {
  text: string;
  timer?: number;
};

export type Recipe = {
  id: string;
  no: string;
  title: string;
  blurb: string;
  category: string;
  cuisine: string;
  time: number;
  difficulty: string;
  baseServings: number;
  weight: number;
  weightUnit: string;
  ingredients: Ingredient[];
  steps: Step[];
  notes?: string;
};

export const RECIPES: Recipe[] = [
  {
    id: "01",
    no: "001",
    title: "Korean-Style Ground Beef Bowl",
    blurb:
      "Sweet, savory, garlicky ground beef with a Korean-inspired sauce — ready in about 12 minutes and perfect over rice.",
    category: "MAINS / RICE BOWL",
    cuisine: "KR",
    time: 12,
    difficulty: "EASY",
    baseServings: 2,
    weight: 200,
    weightUnit: "g",
    ingredients: [
      { qty: 2, unit: "tbsp", name: "sunflower or neutral oil", scale: false },
      { qty: 3, unit: "cloves", name: "garlic, minced" },
      { qty: 1, unit: "tsp", name: "fresh ginger, grated" },
      { qty: 200, unit: "g", name: "ground beef" },
      { qty: 3, unit: "tbsp", name: "soy sauce" },
      { qty: 2, unit: "tbsp", name: "brown sugar" },
      {
        qty: 0.5,
        unit: "tsp",
        name: "gochujang or sriracha",
        note: "optional",
      },
      { qty: 2, unit: "", name: "scallions, thinly sliced" },
      { qty: 1, unit: "tsp", name: "toasted sesame seeds", note: "optional" },
      { qty: 1, unit: "pinch", name: "black pepper", scale: false },
    ],
    steps: [
      {
        text: "MIX THE SAUCE. In a small bowl, stir together {soy sauce}, {brown sugar}, and {gochujang} until the sugar dissolves. Set aside.",
      },
      {
        text: "BLOOM AROMATICS. Heat a large skillet over medium-high heat. Add {oil}, then {garlic} and {ginger}. Stir for about 20 seconds until fragrant — don't let the garlic brown.",
        timer: 20,
      },
      {
        text: "BROWN THE BEEF. Add {ground beef} and {black pepper}. Break it up with a spatula and cook, stirring occasionally, until fully browned with no pink remaining — about 7 minutes. Spoon off excess fat if it's pooling.",
        timer: 420,
      },
      {
        text: "ADD THE SAUCE. Pour the sauce over the beef. Stir to coat and let it bubble for 2 minutes until it thickens and glazes the meat.",
        timer: 120,
      },
      {
        text: "SERVE. Spoon over warm rice. Top with {scallions} and {sesame seeds} if using.",
      },
    ],
    notes:
      "Since we're skipping sesame oil, the extra garlic and ginger help carry the flavor. If you have sesame seeds, toast them in the dry pan for 30 seconds before you start cooking — it wakes up their nutty flavor and makes up for the missing sesame oil. Serving tip: a fried egg on top (runny yolk) takes this over the top. Kimchi or cucumber slices on the side cut the richness nicely. Storage: keeps in the fridge for 3 days and reheats well.",
  },
  {
    id: "02",
    no: "002",
    title: "Pesto Pasta with Chicken",
    blurb:
      "A creamy, bright pesto pasta using ready-cooked chicken — fast weeknight dinner.",
    category: "MAINS / PASTA",
    cuisine: "IT",
    time: 15,
    difficulty: "EASY",
    baseServings: 2,
    weight: 200,
    weightUnit: "g",
    ingredients: [
      {
        qty: 200,
        unit: "g",
        name: "pasta",
        note: "penne, fusilli, or spaghetti",
      },
      { qty: 150, unit: "g", name: "cooked chicken, sliced or shredded" },
      { qty: 4, unit: "tbsp", name: "pesto", note: "green basil" },
      { qty: 1, unit: "tbsp", name: "olive oil" },
      { qty: 1, unit: "clove", name: "garlic, minced" },
      { qty: 100, unit: "g", name: "cherry tomatoes, halved" },
      { qty: 0.5, unit: "", name: "lemon, juiced" },
      { qty: 30, unit: "g", name: "parmesan, grated" },
      {
        qty: 1,
        unit: "tsp",
        name: "salt",
        note: "for the boil",
        scale: false,
      },
      { qty: 0.25, unit: "tsp", name: "black pepper" },
      {
        qty: 1,
        unit: "tbsp",
        name: "pine nuts",
        note: "optional, for garnish",
      },
      {
        qty: 1,
        unit: "pinch",
        name: "fresh basil leaves",
        note: "optional",
        scale: false,
      },
    ],
    steps: [
      {
        text: "BOIL. Bring a large pot of water to a rolling boil. Add {salt} and {pasta}. Cook to one minute shy of the package time, 8 to 10 minutes. Just before draining, scoop out 125ml of pasta water — this is the move most people skip, and it's what makes the sauce cling.",
        timer: 540,
      },
      {
        text: "WARM THE CHICKEN. Heat {olive oil} in a large pan over medium. Add {garlic} and stir 30 seconds until fragrant — don't let it brown. Add {chicken} and warm through, 2 to 3 minutes. You're heating, not browning.",
        timer: 180,
      },
      {
        text: "BURST THE TOMATOES. Toss in {cherry tomatoes} and cook 1 to 2 minutes until they just start to slump. Turn the heat to low.",
        timer: 90,
      },
      {
        text: "COMBINE OFF HEAT. Pull the pan off the burner. Add the drained pasta, {pesto}, {lemon}, and {black pepper}. Toss everything together. Don't cook the pesto on high heat — it goes bitter and dull green. Splash in reserved pasta water a little at a time until the sauce is glossy and coats every strand.",
      },
      {
        text: "SERVE. Plate up and finish with {parmesan}, {pine nuts}, and {basil}. Eat immediately.",
      },
    ],
    notes:
      "Three things to remember: reserve the pasta water before draining (starchy water is what turns pesto from clumpy to silky), add the pesto off the heat (it goes bitter and dulls fast on a hot burner), and finish with lemon juice — it brightens the whole bowl. Salt the pasta water aggressively; it should taste like the sea. Swaps: sun-dried tomatoes instead of cherry, a handful of arugula tossed in at the end, or a spoonful of cream for a richer sauce. This doesn't reheat well — pesto sauces want to be eaten right away.",
  },
  {
    id: "03",
    no: "003",
    title: "Beef Bowl with Sweet Potato Fries, Cottage Cheese & Honey",
    blurb:
      "A simple, satisfying bowl of pan-seared paprika ground beef, crispy sweet potato fries, and creamy honey-drizzled cottage cheese.",
    category: "MAINS / BOWL",
    cuisine: "INTL",
    time: 35,
    difficulty: "EASY",
    baseServings: 2,
    weight: 400,
    weightUnit: "g",
    ingredients: [
      { qty: 400, unit: "g", name: "ground beef" },
      { qty: 2, unit: "tsp", name: "sweet paprika" },
      { qty: 0.75, unit: "tsp", name: "salt", note: "for the beef" },
      { qty: 0.25, unit: "tsp", name: "black pepper" },
      { qty: 1, unit: "tbsp", name: "olive oil", note: "for the pan" },
      { qty: 500, unit: "g", name: "sweet potatoes, cut into fries" },
      { qty: 2, unit: "tbsp", name: "olive oil", note: "for the fries" },
      { qty: 0.5, unit: "tsp", name: "salt", note: "for the fries" },
      { qty: 200, unit: "g", name: "cottage cheese" },
      { qty: 2, unit: "tbsp", name: "honey" },
    ],
    steps: [
      {
        text: "PREHEAT. Preheat your oven to 220°C (425°F) and line a baking tray with parchment paper.",
        timer: 600,
      },
      {
        text: "SEASON THE FRIES. Toss {sweet potatoes} with {olive oil for the fries} and {salt for the fries} until evenly coated. Spread them out in a single layer on the tray, leaving space between each fry so they crisp up rather than steam.",
      },
      {
        text: "BAKE. Bake for about 25 minutes, flipping halfway through, until the edges are crisp and caramelized.",
        timer: 1500,
      },
      {
        text: "COOK THE BEEF. While the fries bake, heat {olive oil for the pan} in a large pan over medium-high heat. Add {ground beef} and break it up with a wooden spoon. Cook until browned and any liquid has evaporated, about 7–8 minutes.",
        timer: 450,
      },
      {
        text: "SEASON THE BEEF. Stir in {sweet paprika}, {salt for the beef}, and {black pepper}. Cook for another minute or two so the paprika blooms in the fat and coats the beef evenly.",
        timer: 90,
      },
      {
        text: "ASSEMBLE & SERVE. In a big bowl, put the fries at the bottom, the cooked meat on top (or to the side), and then on the meat put the cottage cheese and drizzle the cheese with {honey}. Eat right away while everything is hot and crisp.",
      },
    ],
    notes:
      "A pinch of smoked paprika alongside the sweet adds nice depth. If your fries aren't getting crispy, the tray is probably too crowded — split them across two trays. And if you're being lazy, you can swap the sweet potatoes for plain pasta (fusilli works great) — just boil it while the beef cooks and skip the oven entirely.",
  },
  {
    id: "04",
    no: "004",
    title: "Beef Nudličky Gnocchi with Parmesan Cream",
    blurb:
      "Seared beef strips, gnocchi, and parmesan cream sauce — about 20 minutes.",
    category: "MAINS / PASTA",
    cuisine: "CZ",
    time: 20,
    difficulty: "EASY",
    baseServings: 2,
    weight: 300,
    weightUnit: "g",
    ingredients: [
      { qty: 500, unit: "g", name: "fresh refrigerated gnocchi" },
      { qty: 300, unit: "g", name: "beef nudličky", note: "~1cm strips" },
      { qty: 200, unit: "ml", name: "smetana ke vaření 12%" },
      { qty: 60, unit: "g", name: "parmesan, freshly grated" },
      { qty: 1, unit: "tbsp", name: "neutral oil", scale: false },
      {
        qty: 1,
        unit: "tbsp",
        name: "salt",
        note: "for the pasta water",
        scale: false,
      },
      { qty: 0.25, unit: "tsp", name: "salt", note: "for the beef" },
      { qty: 0.5, unit: "tsp", name: "black pepper" },
    ],
    steps: [
      {
        text: "BOIL WATER. Bring a large pot of water to a rolling boil with {salt for the pasta water}. Don't add the gnocchi yet — you want the beef close to ready first.",
        timer: 480,
      },
      {
        text: "HEAT THE PAN HARD. Heat a large pan on high with {neutral oil} until shimmering and just starting to smoke. A cold-ish pan is the #1 cause of grey, weeping beef.",
        timer: 120,
      },
      {
        text: "SEAR THE BEEF. Add all {beef nudličky} in one go and spread flat. Don't stir for 60 seconds, then toss and cook 1–2 minutes more until just cooked through. Season with {salt for the beef} and {black pepper}. Drop heat to medium-low.",
        timer: 240,
      },
      {
        text: "COOK THE GNOCCHI. Add {fresh refrigerated gnocchi} to the boiling water. Check the package — usually 30–60 seconds after they float (~2–3 minutes total). Don't overcook or they turn gluey.",
        timer: 180,
      },
      {
        text: "RESERVE PASTA WATER. Scoop out about 1 cup of starchy gnocchi water before draining. Then drain. This is your insurance for fixing clumps or a tight sauce later.",
      },
      {
        text: "ADD THE CREAM. On medium-low (NOT high — 12% cream splits if boiled hard), pour {smetana ke vaření 12%} into the pan with the beef. Gentle simmer (small lazy bubbles, not a rolling boil) for 1–2 minutes to thicken slightly.",
        timer: 120,
      },
      {
        text: "ADD PARMESAN OFF HEAT. Pull the pan off the heat. Stir in {parmesan} in 2–3 additions until melted smooth. High heat makes it clump.",
        timer: 60,
      },
      {
        text: "COMBINE & SERVE. Fold in the drained gnocchi gently. If the sauce looks tight or grippy, splash in 2–4 tbsp of reserved pasta water until glossy. Serve immediately — sauce thickens fast as it sits.",
      },
    ],
    notes:
      "Cream behavior: 12% smetana ke vaření splits if boiled hard — keep it at a gentle simmer. If it goes grainy, pull off heat and whisk in a splash of cold pasta water to bring it back. Pasta water: don't skip reserving it — it fixes any clumping or tight sauce. Sauce note: 200ml is on the lighter side for 2 portions; next time bump to 300ml + 80g parmesan for saucier results. Optional wine: splash ~30ml dry white into the pan before the cream and let it cook off 30 seconds for a brighter sauce.",
  },
  {
    id: "05",
    no: "005",
    title: "Taco-Stuffed Sweet Potato",
    blurb:
      "Roasted sweet potato halves mashed in their skins and loaded with taco beef, melted cheese, pico de gallo, and avocado.",
    category: "MAINS / STUFFED POTATO",
    cuisine: "MX",
    time: 50,
    difficulty: "EASY",
    baseServings: 2,
    weight: 250,
    weightUnit: "g",
    ingredients: [
      { qty: 1, unit: "", name: "sweet potato", note: "large" },
      { qty: 1, unit: "tbsp", name: "olive oil" },
      { qty: 0.5, unit: "tsp", name: "salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" },
      { qty: 250, unit: "g", name: "ground beef" },
      { qty: 1, unit: "tbsp", name: "taco seasoning" },
      {
        qty: 60,
        unit: "g",
        name: "shredded cheese",
        note: "Monterey Jack or mozzarella",
      },
      {
        qty: 150,
        unit: "g",
        name: "pico de gallo",
        note: "tomato, red onion, jalapeño, cilantro, lime",
      },
      { qty: 1, unit: "", name: "avocado, sliced" },
    ],
    steps: [
      {
        text: "PREHEAT & PREP. Heat the oven to 200°C / 400°F on conventional top/bottom heat (180°C fan is fine too). Halve the {sweet potato} lengthwise, rub the cut faces with {olive oil}, and season with {salt} and {black pepper}.",
        timer: 600,
      },
      {
        text: "ROAST CUT-SIDE DOWN. Lay the halves cut-side down on a parchment-lined tray and roast on the lower-middle rack for 40–45 minutes, until caramelized and fork-tender. The cut faces need direct contact with the hot tray — this is what builds the crust, so don't roast them face-up.",
        timer: 2550,
      },
      {
        text: "BROWN THE BEEF. Meanwhile, brown {ground beef} in a pan over medium-high heat, breaking it up as it cooks. Stir in {taco seasoning} with a splash of water and simmer until glossy and clinging to the meat, about 8 minutes in total.",
        timer: 480,
      },
      {
        text: "MASH IN THE SKIN. Flip the halves cut-side up. Mash the flesh inside the skin with a fork, keeping the skin intact so each half holds together as a bowl.",
      },
      {
        text: "CHEESE, THEN BEEF. Scatter {shredded cheese} over the hot mash so it melts in, then spoon the beef on top. For a proper melt, slide them back into the oven for 3–4 minutes.",
        timer: 210,
      },
      {
        text: "FINISH & SERVE. Top with {pico de gallo} and fanned {avocado}. Serve immediately, while the skins are still crisp.",
      },
    ],
    notes:
      "Cut-side down is the whole trick — that direct contact with the tray is what caramelizes the flesh, so don't skip it, and keep the tray on the lower-middle rack so the faces sit close to the bottom heat. Sour cream or a lime crema on top works well. On fan/convection at 180°C things move a little faster, so check for fork-tenderness at 35 minutes. The beef quantity and seasoning are estimates — the source only shows the browned crumble, so season to taste.",
  },
];
