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
    baseServings: 4,
    weight: 400,
    weightUnit: "g",
    ingredients: [
      { qty: 2, unit: "tbsp", name: "sunflower or neutral oil", scale: false },
      { qty: 6, unit: "cloves", name: "garlic, minced" },
      { qty: 2, unit: "tsp", name: "fresh ginger, grated" },
      { qty: 400, unit: "g", name: "ground beef" },
      { qty: 6, unit: "tbsp", name: "soy sauce" },
      { qty: 4, unit: "tbsp", name: "brown sugar" },
      { qty: 1, unit: "tsp", name: "gochujang or sriracha", note: "optional" },
      { qty: 4, unit: "", name: "scallions, thinly sliced" },
      { qty: 2, unit: "tsp", name: "toasted sesame seeds", note: "optional" },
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
    title: "Lemon Ricotta Pasta",
    blurb:
      "A 15-minute weeknight pasta — silky, bright, and barely-cooked. Pantry ingredients, no cream.",
    category: "MAINS / PASTA",
    cuisine: "IT",
    time: 15,
    difficulty: "EASY",
    baseServings: 4,
    weight: 400,
    weightUnit: "g",
    ingredients: [
      { qty: 400, unit: "g", name: "spaghetti or linguine" },
      { qty: 250, unit: "g", name: "whole-milk ricotta" },
      {
        qty: 80,
        unit: "g",
        name: "parmesan, finely grated",
        note: "plus more to serve",
      },
      { qty: 2, unit: "", name: "lemons, zested and juiced" },
      { qty: 3, unit: "tbsp", name: "extra-virgin olive oil" },
      { qty: 1, unit: "clove", name: "garlic, grated to a paste" },
      { qty: 1, unit: "tsp", name: "flaky salt", scale: false },
      { qty: 0.5, unit: "tsp", name: "black pepper, coarse" },
      { qty: 1, unit: "handful", name: "basil leaves, torn", scale: false },
    ],
    steps: [
      {
        text: "BOIL. Bring a large pot of well-salted water to a rolling boil. Add {pasta} and cook to one minute shy of the package time.",
      },
      {
        text: "BUILD THE BASE. While the pasta cooks, whisk {ricotta}, {parmesan}, {lemon zest}, half the {lemon juice}, {olive oil}, {garlic}, {salt}, and {pepper} in a wide bowl until smooth.",
      },
      {
        text: "RESERVE WATER. Just before draining, scoop out 250ml of pasta water. Drain the pasta — do not rinse.",
      },
      {
        text: "EMULSIFY. Add the hot pasta to the ricotta bowl with a generous splash of pasta water. Toss vigorously for a full minute, adding more water a splash at a time, until the sauce is glossy and clings to every strand.",
        timer: 60,
      },
      {
        text: "FINISH. Taste. Add the remaining {lemon juice} if you want more brightness. Top with {basil}, more parmesan, and another grind of pepper.",
      },
    ],
    notes:
      "The pasta water is doing real work here — it's not optional. The starch is what turns ricotta from a clump into a sauce. Take the pasta off the heat one full minute early; it'll finish cooking when you toss it. If your ricotta is grainy, blitz it in a food processor for 10 seconds first — instant transformation. Leftovers: ricotta sauces don't reheat beautifully. If you must, add a splash of milk over low heat.",
  },
  {
    id: "03",
    no: "003",
    title: "Crispy Smashed Potatoes",
    blurb:
      "Boiled until tender, smashed flat, then roasted hard until shatteringly crisp on the outside and creamy within.",
    category: "SIDES / ROASTED",
    cuisine: "—",
    time: 50,
    difficulty: "EASY",
    baseServings: 4,
    weight: 1,
    weightUnit: "kg",
    ingredients: [
      {
        qty: 1000,
        unit: "g",
        name: "small waxy potatoes",
        note: "baby yukon or fingerling",
      },
      { qty: 4, unit: "tbsp", name: "olive oil" },
      {
        qty: 4,
        unit: "tbsp",
        name: "kosher salt",
        note: "for the boil",
        scale: false,
      },
      {
        qty: 1,
        unit: "tsp",
        name: "flaky salt",
        note: "to finish",
        scale: false,
      },
      { qty: 4, unit: "sprigs", name: "rosemary or thyme", scale: false },
      { qty: 2, unit: "cloves", name: "garlic, smashed" },
      { qty: 1, unit: "", name: "lemon, for zesting", scale: false },
    ],
    steps: [
      {
        text: "BOIL. Place {potatoes} in a pot, cover with cold water by 2cm, and add {kosher salt}. Bring to a boil, then simmer until a knife slides through with no resistance — 18 to 22 minutes.",
        timer: 1200,
      },
      {
        text: "PREHEAT. While they boil, heat the oven to 230°C / 450°F with a rimmed sheet pan inside.",
      },
      {
        text: "DRY. Drain the potatoes and let them steam off in the colander for 5 minutes. Surface moisture is the enemy of crisp.",
        timer: 300,
      },
      {
        text: "SMASH. Pull the hot pan from the oven. Drizzle with half the {olive oil}. Arrange potatoes with space between them and press each one flat with the bottom of a glass to about 1.5cm thick.",
      },
      {
        text: "ROAST. Drizzle with the remaining {olive oil}, scatter {rosemary} and {garlic}, and roast for 25 to 30 minutes, flipping once at the halfway point, until deeply golden and crackly.",
        timer: 1620,
      },
      {
        text: "FINISH. Transfer to a platter. Hit with {flaky salt} and a fine grating of {lemon zest} while still hot.",
      },
    ],
    notes:
      "Three rules for shatter-crisp potatoes: salt the boiling water aggressively, dry them well before smashing, and give them room on the pan. Crowded potatoes steam instead of roast. If you're doubling the batch, use two pans — don't pile them on. The lemon zest at the end is the secret. It cuts the richness and makes them taste like a restaurant did them.",
  },
  {
    id: "04",
    no: "004",
    title: "Miso Butter Mushrooms on Toast",
    blurb:
      "Caramelized mushrooms glazed in white miso and butter, piled on toasted sourdough. Vegetarian, ten minutes.",
    category: "BRUNCH / TOAST",
    cuisine: "JP",
    time: 10,
    difficulty: "EASY",
    baseServings: 2,
    weight: 400,
    weightUnit: "g",
    ingredients: [
      {
        qty: 400,
        unit: "g",
        name: "mixed mushrooms",
        note: "shiitake, oyster, cremini",
      },
      { qty: 40, unit: "g", name: "unsalted butter" },
      { qty: 1, unit: "tbsp", name: "olive oil" },
      { qty: 1, unit: "tbsp", name: "white miso paste" },
      { qty: 1, unit: "tsp", name: "soy sauce" },
      { qty: 1, unit: "tsp", name: "rice vinegar" },
      { qty: 2, unit: "cloves", name: "garlic, sliced" },
      { qty: 2, unit: "thick slices", name: "sourdough" },
      { qty: 2, unit: "tbsp", name: "chives, finely chopped" },
      { qty: 1, unit: "pinch", name: "black pepper", scale: false },
    ],
    steps: [
      {
        text: "PREP. Tear larger {mushrooms} into bite-sized pieces. Don't slice — torn edges crisp better. Whisk {miso}, {soy sauce}, and {rice vinegar} in a small bowl.",
      },
      {
        text: "SEAR. Heat {olive oil} in a wide skillet over high heat until shimmering. Add the mushrooms in one layer and DON'T STIR for 3 minutes. Let them get deeply golden underneath.",
        timer: 180,
      },
      {
        text: "TOSS. Stir, add {butter} and {garlic}, and cook another 2 minutes, tossing frequently, until everything is glossy and browned.",
        timer: 120,
      },
      {
        text: "GLAZE. Pull from the heat. Pour in the miso mixture and toss — it should coat the mushrooms in a dark, lacquered glaze. The residual heat is enough; don't put it back on the burner or the miso will go bitter.",
      },
      {
        text: "TOAST. Toast {sourdough} until very dark — almost too dark. The mushrooms are rich; the bread needs to hold its own.",
      },
      {
        text: "ASSEMBLE. Pile mushrooms on toast. Scatter {chives} and {black pepper}. Eat immediately.",
      },
    ],
    notes:
      "Miso burns easily. Always add it OFF the heat and let the residual warmth wake it up. If you want this even more savory, crack a soft egg yolk over the top — it pools into the glaze. To make this a full dinner, double the mushrooms and serve on grits or polenta instead of toast.",
  },
  {
    id: "05",
    no: "005",
    title: "Charred Cabbage with Anchovy Butter",
    blurb:
      "A whole quartered cabbage, blistered hard, sauced with a salty anchovy-caper-lemon butter. Side or main.",
    category: "SIDES / ROASTED",
    cuisine: "—",
    time: 30,
    difficulty: "EASY",
    baseServings: 4,
    weight: 1,
    weightUnit: "head",
    ingredients: [
      {
        qty: 1,
        unit: "",
        name: "savoy or sweetheart cabbage",
        note: "about 800g",
      },
      { qty: 80, unit: "g", name: "unsalted butter, softened" },
      { qty: 6, unit: "fillets", name: "anchovies in oil, minced" },
      { qty: 1, unit: "tbsp", name: "capers, drained and chopped" },
      { qty: 1, unit: "clove", name: "garlic, grated" },
      { qty: 1, unit: "", name: "lemon, zested and juiced" },
      { qty: 2, unit: "tbsp", name: "parsley, chopped" },
      { qty: 2, unit: "tbsp", name: "olive oil" },
      { qty: 1, unit: "tsp", name: "black pepper, coarse" },
    ],
    steps: [
      {
        text: "PREHEAT. Heat the oven to 240°C / 465°F. Line a sheet pan with parchment.",
      },
      {
        text: "QUARTER. Cut the {cabbage} through the core into quarters so each piece holds together. Brush all cut surfaces generously with {olive oil}. Season with salt and {black pepper}.",
      },
      {
        text: "ROAST. Lay cut-side-down on the pan and roast for 18 minutes, then flip to the other cut side and roast another 8 minutes — you want hard char, not soft steam.",
        timer: 1560,
      },
      {
        text: "BUTTER. Mash {butter}, {anchovies}, {capers}, {garlic}, {lemon zest}, and half the {lemon juice} with a fork until smooth. Taste — the anchovies should make it taste deeply savory, not fishy.",
      },
      {
        text: "DRESS. The moment the cabbage comes out, dollop the butter onto each wedge. It will melt into the layers. Scatter {parsley} and finish with the remaining {lemon juice}.",
      },
    ],
    notes:
      "Don't be afraid of the char. The black bits ARE the flavor. If your oven runs cool, finish under the broiler for the last 2 minutes. The compound butter doubles as a stunning topping for roast chicken, baked potatoes, or grilled bread — make a double batch and freeze the rest in a log.",
  },
  {
    id: "06",
    no: "006",
    title: "Cold Sesame Noodles",
    blurb:
      "Chewy noodles in a creamy sesame sauce — chilled, slurpy, and built in 12 minutes from a pantry list.",
    category: "MAINS / NOODLES",
    cuisine: "CN",
    time: 12,
    difficulty: "EASY",
    baseServings: 2,
    weight: 200,
    weightUnit: "g",
    ingredients: [
      {
        qty: 200,
        unit: "g",
        name: "fresh wheat noodles",
        note: "or 150g dried",
      },
      { qty: 3, unit: "tbsp", name: "tahini or chinese sesame paste" },
      { qty: 2, unit: "tbsp", name: "soy sauce" },
      {
        qty: 1,
        unit: "tbsp",
        name: "black vinegar",
        note: "or rice vinegar",
      },
      { qty: 1, unit: "tbsp", name: "honey or sugar" },
      { qty: 1, unit: "tsp", name: "chili crisp", note: "to taste" },
      { qty: 1, unit: "clove", name: "garlic, grated" },
      { qty: 1, unit: "tsp", name: "toasted sesame oil" },
      { qty: 1, unit: "", name: "small cucumber, julienned" },
      { qty: 2, unit: "", name: "scallions, sliced thin" },
      { qty: 1, unit: "tbsp", name: "toasted sesame seeds" },
    ],
    steps: [
      {
        text: "BOIL. Cook {noodles} according to the package. Drain, rinse under cold running water until ice-cold, and drain very well. Toss with the {sesame oil} so they don't clump.",
      },
      {
        text: "WHISK. In a bowl, combine {tahini}, {soy sauce}, {black vinegar}, {honey}, {chili crisp}, and {garlic}. Add 3 tablespoons of cold water, a tablespoon at a time, whisking until it's the texture of heavy cream.",
      },
      {
        text: "TOSS. Pour the sauce over the noodles. Toss with tongs or chopsticks until every strand is coated. Taste and adjust — more vinegar for sharpness, more honey for balance.",
      },
      {
        text: "PLATE. Pile into bowls. Top with {cucumber}, {scallions}, and {sesame seeds}. Eat cold.",
      },
    ],
    notes:
      "Two notes on tahini. First, stir it well from the bottom of the jar — the oil separates and you need it. Second, the sauce will look broken when you first add water. Keep whisking. It comes together suddenly, like mayonnaise. To make it a full meal, top with shredded poached chicken, crispy tofu, or a halved jammy egg.",
  },
  {
    id: "07",
    no: "007",
    title: "One-Pan Harissa Chickpeas",
    blurb:
      "Chickpeas crisped in olive oil, glazed with harissa and tomato, finished with yogurt and herbs. 25 minutes, one pan.",
    category: "MAINS / VEGETARIAN",
    cuisine: "MA",
    time: 25,
    difficulty: "EASY",
    baseServings: 4,
    weight: 800,
    weightUnit: "g",
    ingredients: [
      { qty: 2, unit: "tins", name: "chickpeas (400g each), drained" },
      { qty: 4, unit: "tbsp", name: "olive oil" },
      { qty: 1, unit: "", name: "yellow onion, finely diced" },
      { qty: 4, unit: "cloves", name: "garlic, sliced" },
      {
        qty: 3,
        unit: "tbsp",
        name: "harissa paste",
        note: "rose harissa if you can",
      },
      { qty: 2, unit: "tbsp", name: "tomato paste" },
      { qty: 1, unit: "tsp", name: "cumin, ground" },
      { qty: 1, unit: "tsp", name: "smoked paprika" },
      { qty: 200, unit: "ml", name: "vegetable stock or water" },
      { qty: 200, unit: "g", name: "thick yogurt" },
      {
        qty: 1,
        unit: "handful",
        name: "cilantro and dill, torn",
        scale: false,
      },
      { qty: 1, unit: "", name: "lemon, in wedges", scale: false },
    ],
    steps: [
      {
        text: "DRY. Spread {chickpeas} on a clean towel and pat them very dry. Wet chickpeas won't crisp.",
      },
      {
        text: "CRISP. Heat {olive oil} in a wide skillet over medium-high. Add chickpeas in one layer and cook, undisturbed, until golden — about 8 minutes. Stir once and crisp another 3.",
        timer: 660,
      },
      {
        text: "AROMATICS. Push chickpeas to the edges. Add {onion} to the center and cook 4 minutes until soft. Add {garlic}, {cumin}, and {smoked paprika} and stir for 30 seconds.",
        timer: 270,
      },
      {
        text: "GLAZE. Stir in {harissa} and {tomato paste}. Toast for a minute until it darkens and smells deep. Pour in {stock}, scrape the pan, and simmer 5 minutes until the sauce coats the chickpeas.",
        timer: 360,
      },
      {
        text: "SERVE. Spread {yogurt} on a wide plate. Spoon chickpeas on top. Scatter {herbs} and serve with {lemon} for squeezing.",
      },
    ],
    notes:
      "Harissa varies wildly in heat. Start with two tablespoons, taste at the glaze step, and add the third if you want more punch. Drying the chickpeas is the single biggest move in this recipe — towel them, then towel them again. Serve over couscous, with warm flatbread, or as-is for a no-carb dinner. The leftovers eat beautifully cold the next day.",
  },
  {
    id: "08",
    no: "008",
    title: "Sheet-Pan Salmon with Soy Glaze",
    blurb:
      "Salmon fillets glazed in soy, honey, and ginger, roasted alongside broccolini until just barely cooked through.",
    category: "MAINS / FISH",
    cuisine: "—",
    time: 20,
    difficulty: "EASY",
    baseServings: 4,
    weight: 600,
    weightUnit: "g",
    ingredients: [
      { qty: 4, unit: "fillets", name: "salmon (150g each), skin-on" },
      { qty: 400, unit: "g", name: "broccolini or tenderstem" },
      { qty: 3, unit: "tbsp", name: "soy sauce" },
      { qty: 2, unit: "tbsp", name: "honey" },
      { qty: 1, unit: "tbsp", name: "rice vinegar" },
      { qty: 1, unit: "tbsp", name: "fresh ginger, grated" },
      { qty: 2, unit: "cloves", name: "garlic, grated" },
      { qty: 2, unit: "tbsp", name: "neutral oil" },
      { qty: 1, unit: "tsp", name: "toasted sesame seeds" },
      { qty: 2, unit: "", name: "scallions, sliced thin" },
    ],
    steps: [
      {
        text: "PREHEAT. Heat the oven to 220°C / 425°F. Line a sheet pan with parchment.",
      },
      {
        text: "GLAZE. Whisk {soy sauce}, {honey}, {rice vinegar}, {ginger}, and {garlic}. Reserve 2 tablespoons for finishing.",
      },
      {
        text: "ARRANGE. Toss {broccolini} with {neutral oil} and a pinch of salt. Spread on one side of the pan. Place {salmon} skin-down on the other side and brush generously with the glaze.",
      },
      {
        text: "ROAST. Roast 10 to 12 minutes until the salmon flakes when nudged but is still glossy in the center. Broccolini should be charred at the tips.",
        timer: 660,
      },
      {
        text: "FINISH. Drizzle the reserved glaze over the salmon. Top with {sesame seeds} and {scallions}.",
      },
    ],
    notes:
      "Salmon doneness is personal. 50°C is rare and silky, 55°C is medium and flaky, 60°C is fully cooked. Pull it 2°C below your target — it climbs while resting. The glaze will char a bit on the pan; that's flavor, not a mistake. If you want sticky-sweet caramelized edges, switch to broil for the final 90 seconds.",
  },
  {
    id: "09",
    no: "009",
    title: "Brown Butter Chocolate Chunk Cookies",
    blurb:
      "A small batch — twelve cookies, deeply browned butter, dark chocolate in slabs not chips, finished with flaky salt.",
    category: "BAKING / COOKIES",
    cuisine: "—",
    time: 45,
    difficulty: "MEDIUM",
    baseServings: 12,
    weight: 12,
    weightUnit: "cookies",
    ingredients: [
      { qty: 170, unit: "g", name: "unsalted butter" },
      { qty: 200, unit: "g", name: "dark brown sugar, packed" },
      { qty: 50, unit: "g", name: "granulated sugar" },
      { qty: 1, unit: "", name: "large egg" },
      { qty: 1, unit: "", name: "egg yolk" },
      { qty: 1, unit: "tsp", name: "vanilla extract" },
      { qty: 240, unit: "g", name: "all-purpose flour" },
      { qty: 1, unit: "tsp", name: "baking soda" },
      { qty: 1, unit: "tsp", name: "fine sea salt" },
      { qty: 200, unit: "g", name: "dark chocolate, hand-chopped" },
      {
        qty: 1,
        unit: "tsp",
        name: "flaky salt",
        note: "to finish",
        scale: false,
      },
    ],
    steps: [
      {
        text: "BROWN. Melt {butter} in a light-colored saucepan over medium. Swirl constantly. After 5 to 6 minutes the foam will subside, the milk solids will turn deep amber, and it will smell like toffee. Pull immediately and pour into a heatproof bowl, scraping all the brown bits.",
        timer: 360,
      },
      {
        text: "COOL. Add {brown sugar} and {granulated sugar}. Whisk vigorously. Let sit 10 minutes — you don't want to scramble the eggs.",
        timer: 600,
      },
      {
        text: "WET. Whisk in {egg}, {egg yolk}, and {vanilla} until glossy and a shade lighter, about 1 minute.",
      },
      {
        text: "DRY. Add {flour}, {baking soda}, and {sea salt}. Fold with a spatula until just barely combined. Add {chocolate} and fold again.",
      },
      {
        text: "REST. Cover and refrigerate at least 30 minutes — overnight is even better. The flour hydrates and the cookies get chewier.",
        timer: 1800,
      },
      {
        text: "BAKE. Heat oven to 190°C / 375°F. Scoop 60g balls onto a lined sheet, well spaced. Bake 11 to 13 minutes until the edges are set but the centers still look soft.",
        timer: 720,
      },
      {
        text: "FINISH. The moment they come out, bang the pan on the counter once to deflate them. Sprinkle with {flaky salt}. Cool 10 minutes on the pan.",
      },
    ],
    notes:
      "Brown butter is a watching game — go from medium to medium-low once it foams, and don't walk away. The difference between perfect and burnt is about 30 seconds. Hand-chopping the chocolate (rather than using chips) gives you puddles, shards, and dust — three textures of chocolate per bite. Banging the pan is not a joke. It's the move that gives bakery-style cookies their wrinkled, fudgy centers.",
  },
  {
    id: "10",
    no: "010",
    title: "Tomato Confit on Whipped Feta",
    blurb:
      "Cherry tomatoes slow-poached in olive oil with garlic and herbs, spooned over cloud-like whipped feta.",
    category: "STARTERS / DIP",
    cuisine: "GR",
    time: 60,
    difficulty: "EASY",
    baseServings: 6,
    weight: 500,
    weightUnit: "g",
    ingredients: [
      { qty: 500, unit: "g", name: "cherry or datterini tomatoes" },
      { qty: 250, unit: "ml", name: "good olive oil" },
      { qty: 6, unit: "cloves", name: "garlic, peeled and lightly smashed" },
      { qty: 4, unit: "sprigs", name: "thyme" },
      {
        qty: 1,
        unit: "",
        name: "small red chili, halved",
        note: "optional",
      },
      { qty: 1, unit: "strip", name: "lemon peel", scale: false },
      { qty: 250, unit: "g", name: "feta in brine, drained" },
      { qty: 100, unit: "g", name: "greek yogurt" },
      { qty: 1, unit: "tbsp", name: "lemon juice" },
      {
        qty: 1,
        unit: "",
        name: "warm flatbread or sourdough, to serve",
        scale: false,
      },
    ],
    steps: [
      {
        text: "PREHEAT. Heat the oven to 150°C / 300°F.",
      },
      {
        text: "CONFIT. Place {tomatoes}, {garlic}, {thyme}, {chili}, and {lemon peel} in a small ovenproof dish. They should sit in a single tight layer. Pour over {olive oil} — it should come at least halfway up the tomatoes.",
      },
      {
        text: "ROAST. Slide into the oven and roast for 45 minutes, until the tomatoes have slumped and burst and the oil is stained orange.",
        timer: 2700,
      },
      {
        text: "WHIP. While the tomatoes confit, blitz {feta}, {yogurt}, and {lemon juice} in a food processor for a full 2 minutes — yes, two whole minutes. Stop, scrape, and blitz again. It should be impossibly silky.",
        timer: 120,
      },
      {
        text: "ASSEMBLE. Spread the whipped feta in a thick, swooping layer on a wide plate. Spoon the tomatoes and a generous pour of their fragrant oil over the top. Tear in some of the soft garlic.",
      },
      {
        text: "EAT. Scoop with warm {flatbread}.",
      },
    ],
    notes:
      "The confit oil is liquid gold. Save every drop in a clean jar in the fridge — it's incredible drizzled on eggs, pasta, or grilled bread for the next two weeks. The feta wants to be properly whipped: short bursts give you grainy paste, long ones give you cloud. Don't shortcut the time. To make this a full lunch, pile it onto toast with a soft egg and arugula.",
  },
];
