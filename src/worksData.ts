export type Size = "large" | "medium" | "small";

export interface Project {
  slug: string;
  title: string;
  works: Work[];
  cover: string;
}

export interface Work {
  title: string;
  slug: string;
  tags: string[];
  images: Partial<Record<Size, string>>;
}

export type PortfolioItem = Project | Work;

const work = (
  slug: string,
  title: string,
  tags: string[],
  ext: "jpg" | "png" | "avif" = "jpg",
  sizes: Size[] = ["large", "medium", "small"],
): Work => ({
  title,
  slug,
  tags,
  images: Object.fromEntries(
    sizes.map((size) => [size, `/works/${slug}/${slug}-${size}.${ext}`]),
  ),
});

const GD = ["graphic-design"];
const CI = ["childrens-illustration"];
const FA = ["fine-arts"];
const LS: Size[] = ["large", "small"];
const L: Size[] = ["large"];
const M: Size[] = ["medium"];
const S: Size[] = ["small"];
const LMS: Size[] = ["large", "medium", "small"];

const octopusPoster = work(
  "the-octopus-poster",
  '"The Octopus" Poster',
  GD,
  "jpg",
  LS,
);
const flaxGranola = work("flax-granola", "Flax Granola", GD, "jpg", LS);
const breadTestimonial = work(
  "bread-testimonial",
  "Bread Testimonial",
  GD,
  "jpg",
  LMS,
);
const astoriaPoster = work("astoria-poster", "Astoria Poster", GD, "jpg", LMS);
const beetleParty = work("beetle-party", "Beetle Party", CI, "png", LS);
const allIsWellPoster = work(
  "all-is-well-poster",
  '"All is Well" Poster',
  GD,
  "jpg",
  LS,
);
const granolaLabel = work("granola-label", "Granola Label", GD, "png", LMS);
const allIsWellPosterAlt = work(
  "all-is-well-poster-alt",
  '"All is Well" Poster, Alternate Version',
  GD,
  "jpg",
  LS,
);
const lightstreetPoster = work(
  "lightstreet-poster",
  '"Lightstreet" Poster',
  GD,
  "png",
  LS,
);
const noPetsPoster = work("no-pets-poster", '"No Pets" Poster', GD, "png", LMS);
const bdayInfo = work("bday-info", "Bon Marché Form", GD, "jpg", LMS);
const bonMarchePostcardBag = work(
  "bon-marche-postcard-bag",
  "Bon Marché Postcard Bag",
  GD,
  "jpg",
  M,
);
const bonMarchePostcardShoes = work(
  "bon-marche-postcard-shoes",
  "Bon Marché Postcard Shoes",
  GD,
  "jpg",
  M,
);
const bonMarcheSign = work("bon-marche-sign", "Bon Marché Sign", GD, "jpg", L);
const bonMarchePostcardBagWordy = work(
  "bon-marche-postcard-bag-wordy",
  "Bon Marché Postcard Bag, Wordy Version",
  GD,
  "jpg",
  M,
);
const bonMarchePostcardPillow = work(
  "bon-marche-postcard-pillow",
  "Bon Marché Postcard Pillow",
  GD,
  "jpg",
  M,
);
const iluma = work("iluma", "Iluma", GD, "jpg", LMS);
const panericaPoster = work(
  "panerica-poster",
  '"Panerica" Poster',
  GD,
  "png",
  LS,
);
const webDevelopment = work("web-development", "Web Development", GD, "png", S);
const seashellPattern = work(
  "seashell-pattern",
  "Seashell Pattern",
  CI,
  "jpg",
  LMS,
);
const christmasOrnaments = work(
  "christmas-ornaments",
  "Christmas Ornaments",
  CI,
  "jpg",
  LMS,
);
const coralPattern = work("coral-pattern", "Coral Pattern", CI, "jpg", LMS);
const colorfulFishPattern = work(
  "colorful-fish-pattern",
  "Colorful Fish Pattern",
  CI,
  "jpg",
  LMS,
);
const flaxGranolaInfographic = work(
  "flax-granola-infographic",
  "Flax Granola Infographic",
  GD,
  "jpg",
  LMS,
);
const flyrodCover = work(
  "flyrod-cover",
  "Flyrod Cover",
  ["graphic-design", "childrens-illustration"],
  "avif",
  M,
);
const goingGreenWithConstantine = work(
  "going-green-with-constantine",
  "Going Green with Constantine",
  CI,
  "jpg",
  LMS,
);
const junkFoodPattern = work(
  "junk-food-pattern",
  "Junk Food Pattern",
  CI,
  "jpg",
  LS,
);
const pinkFloralPattern = work(
  "pink-floral-pattern",
  "Pink Floral Pattern",
  CI,
  "jpg",
  LMS,
);
const littleWomen = work("little-women", "Little Women", CI, "jpg", LS);
const pinkAutumnLeavesPumpkins = work(
  "pig-autumn-leaves-pumpkins",
  "Pig, Autumn Leaves and Pumpkins",
  CI,
  "jpg",
  L,
);
const flaxGranolaBag = work(
  "flax-granola-bag",
  "Flax Granola Bag",
  GD,
  "png",
  L,
);
const yaztzeePoster = work("yaztzee-poster", "Yaztzee Poster", GD, "png", L);
const strangeAnimalPoster = work(
  "strange-animal-poster",
  "Strange Animal Poster",
  GD,
  "png",
  L,
);
const astoriaSpringfestPoster = work(
  "astoria-springfest-poster",
  "Astoria Springfest Poster",
  GD,
  "png",
  L,
);
const starfishWine = work("starfish-wine", "Starfish Wine", GD, "png", L);
const britishTable = work("british-table", "British Table", GD, "png", L);
const irelandMap = work(
  "ireland-map",
  "Ireland Map",
  ["graphic-design", "children's-illustration"],
  "png",
  L,
);

const worksData: Work[] = [
  work("highway-vape", "Smoke Break", FA),
  work("pumpkin", "Pumpkin", FA, "jpg", L),
  octopusPoster,
  work("ocean-creatures-pattern", "Ocean Creatures Pattern", CI, "jpg", LMS),
  work("flyrod-rainbow-trout", "Rainbow Trout", CI),
  work("street", "Street Scene", CI),
  work("millionaire-shortbread", "Millionaire Shortbread", CI),
  work(
    "bolo-cat",
    "Cat with Guitar",
    ["childrens-illustration", "fine-arts"],
    "png",
  ),
  work("star-dress", "Star Dress", CI),
  work("western", "Western", CI),
  work("christmas-card-2025", "Christmas Card 2025", CI, "png"),
  work(
    "cello-dog",
    "Cello Dog",
    ["childrens-illustration", "fine-arts"],
    "jpg",
    LS,
  ),
  flaxGranola,
  work("tarantula", "Tarantula", FA, "png"),
  work("austen-puzzle", "Austen Puzzle", CI),
  work("astoria-park", "Astoria Park", CI),
  work("sunhead", "Sunhead", CI, "jpg", LS),
  astoriaPoster,
  work("angel", "Angel", ["childrens-illustration", "fine-arts"], "png", LS),
  littleWomen,
  work("self-portrait-kitchen", "Self Portrait, Kitchen", FA),
  work("industrial-street", "Industrial Street", CI, "png"),
  work("ouija", "Ouija", CI, "png"),
  work("egg-ham-and-chips", "Egg, Ham, and Chips", CI),
  work("self-portrait", "Self Portrait", FA, "jpg", LS),
  beetleParty,
  work("irish-stew", "Irish Stew", CI),
  breadTestimonial,
  granolaLabel,
  allIsWellPoster,
  allIsWellPosterAlt,
  lightstreetPoster,
  noPetsPoster,
  bdayInfo,
  iluma,
  panericaPoster,
  webDevelopment,
  seashellPattern,
  work("battleship", "Battleship", CI),
  work("central-park", "Central Park", CI),
  christmasOrnaments,
  work("constantine", "Constantine", CI),
  coralPattern,
  colorfulFishPattern,
  flaxGranolaInfographic,
  flyrodCover,
  work("girl-and-dog-soccer", "Girl and Dog Playing Soccer", CI, "jpg", L),
  work("girls-running", "Girls Running", CI),
  goingGreenWithConstantine,
  work("haunted-interior", "Haunted Interior", CI, "jpg", L),
  junkFoodPattern,
  work("octopus-builder", "Octopus Builder", CI),
  work("pig-and-pumpkins", "Pig and Pumpkins", CI, "png", L),
  pinkAutumnLeavesPumpkins,
  work("pig-in-vegetable-garden", "Pig in Vegetable Garden", CI, "png"),
  pinkFloralPattern,
  flaxGranolaBag,
  work("submarine-coral-reef", "Submarine Coral Reef", CI, "jpg", LS),
  work("toy-robot-bookshelf", "Toy Robot Bookshelf", CI),
  work("underwater-diver", "Underwater Diver", CI),
  work("underwater-mermaid", "Underwater Mermaid", CI, "png", L),
  work("window-display", "Window Display", CI, "jpg", L),
  work("ashes-comic", "Ashes Comic", FA, "png", L),
  work("dilbert-tattoo", "Dilbert Tattoo", FA, "png", L),
  work("hot-dog-woman", "Hot Dog Woman", FA, "png", L),
  work("mr-scribble-cover", "Mr. Scribble Cover", FA, "jpg", L),
  work("pool-man", "Pool Man", FA, "png", L),
  work("cento", "Cento", FA, "png", LS),
  bonMarchePostcardBag,
  bonMarchePostcardShoes,
  bonMarcheSign,
  bonMarchePostcardPillow,
  bonMarchePostcardBagWordy,
  work("monks", "Monks", CI, "png", L),
  work("highway", "Highway", FA, "png", L),
  work("king-and-lady", "King and Lady", CI, "png", L),
  work("holy-scribe", "Holy Scribe", CI, "png", L),
];

export default worksData;

export const worksByCategory = new Map<string, Work[]>();

// Populate the worksByCategory map with works grouped by their tags.
for (const work of worksData) {
  for (const tag of work.tags) {
    const list = worksByCategory.get(tag);
    if (list) list.push(work);
    else worksByCategory.set(tag, [work]);
  }
}
export const categories = [
  { label: "Graphic Design", value: "graphic-design" },
  { label: "Children's Illustration", value: "childrens-illustration" },
  { label: "Fine Arts", value: "fine-arts" },
];

const filmPosters: Project = {
  slug: "film-posters",
  title: "Film Posters",
  works: [
    octopusPoster,
    allIsWellPosterAlt,
    lightstreetPoster,
    noPetsPoster,
    panericaPoster,
    yaztzeePoster,
    strangeAnimalPoster,
  ],
  cover:
    allIsWellPoster.images?.small ||
    allIsWellPoster.images?.medium ||
    allIsWellPoster.images?.large ||
    "",
};
const patterns: Project = {
  slug: "patterns",
  title: "Patterns",
  works: [
    seashellPattern,
    beetleParty,
    christmasOrnaments,
    coralPattern,
    colorfulFishPattern,
    junkFoodPattern,
    pinkFloralPattern,
  ],
  cover:
    beetleParty.images?.small ||
    beetleParty.images?.medium ||
    beetleParty.images?.large ||
    "",
};
const bread: Project = {
  slug: "bread",
  title: "Columbia County Bread & Granola",
  works: [flaxGranola, breadTestimonial, flaxGranolaInfographic, granolaLabel],
  cover:
    breadTestimonial.images.small ||
    breadTestimonial.images.medium ||
    breadTestimonial.images.large ||
    "",
};
const bonMarche: Project = {
  slug: "bon-marche",
  title: "Bon Marché",
  works: [
    bonMarchePostcardBagWordy,
    bdayInfo,
    bonMarchePostcardPillow,
    bonMarchePostcardBag,
    bonMarchePostcardShoes,
    bonMarcheSign,
  ],
  cover:
    bdayInfo.images?.small ||
    bdayInfo.images?.medium ||
    bdayInfo.images?.large ||
    "",
};
const bookCovers: Project = {
  slug: "book-covers",
  title: "Book Covers",
  works: [
    flyrodCover,
    goingGreenWithConstantine,
    littleWomen,
    pinkAutumnLeavesPumpkins,
  ],
  cover:
    flyrodCover.images?.small ||
    flyrodCover.images?.medium ||
    flyrodCover.images?.large ||
    "",
};
const graphicDesignItems: PortfolioItem[] = [
  filmPosters,
  bookCovers,
  bread,
  patterns,
  bonMarche,
  iluma,
  webDevelopment,
  astoriaPoster,
  astoriaSpringfestPoster,
  starfishWine,
  britishTable,
  irelandMap,
];

export const categoryItems: Record<string, PortfolioItem[]> = {
  ...Object.fromEntries(
    categories.map(({ value }) => [value, worksByCategory.get(value) ?? []]),
  ),
  "graphic-design": graphicDesignItems,
};

export const projects = [
  ...new Map(
    Object.values(categoryItems)
      .flat()
      .filter((item): item is Project => "works" in item)
      .map((project) => [project.slug, project]),
  ).values(),
];

export const worksBySlug = new Map(
  [
    ...worksData,
    ...Object.values(categoryItems)
      .flat()
      .flatMap((item) => ("works" in item ? item.works : [item])),
  ].map((item) => [item.slug, item]),
);
