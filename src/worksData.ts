export type Size = "large" | "medium" | "small";

export interface Project {
  slug: string;
  title: string;
  works: Work[];
  cover: string;
  coverPosition?: string;
}

export interface Work {
  title: string;
  slug: string;
  images: Partial<Record<Size, string>>;
}

export type PortfolioItem = Project | Work;

export interface PortfolioCategoryPage {
  slug: string;
  label: string;
  layout: "grid" | "masonry";
  items: PortfolioItem[];
  hoverTitles?: boolean;
}

const work = (
  slug: string,
  title: string,
  ext: "jpg" | "png" | "avif" = "jpg",
  sizes: Size[] = ["large", "medium", "small"],
): Work => ({
  title,
  slug,
  images: Object.fromEntries(
    sizes.map((size) => [size, `/works/${slug}/${slug}-${size}.${ext}`]),
  ),
});

const LS: Size[] = ["large", "small"];
const L: Size[] = ["large"];
const M: Size[] = ["medium"];
const LMS: Size[] = ["large", "medium", "small"];

const octopusPoster = work(
  "the-octopus-poster",
  '"The Octopus" Poster',
  "jpg",
  LS,
);
const flaxGranola = work("flax-granola", "Flax Granola", "jpg", LS);
const breadTestimonial = work(
  "bread-testimonial",
  "Bread Testimonial",
  "jpg",
  LMS,
);
const beetleParty = work("beetle-party", "Beetle Party", "png", L);
const allIsWellPoster = work(
  "all-is-well-poster",
  '"All is Well" Poster',
  "jpg",
  LS,
);
const granolaLabel = work("granola-label", "Granola Label", "png", LMS);
const allIsWellPosterAlt = work(
  "all-is-well-poster-alt",
  '"All is Well" Poster, Alternate Version',
  "jpg",
  LS,
);
const lightstreetPoster = work(
  "lightstreet-poster",
  '"Lightstreet" Poster',
  "png",
  LS,
);
const noPetsPoster = work("no-pets-poster", '"No Pets" Poster', "png", LMS);
const bdayInfo = work("bday-info", "Bon Marché Form", "jpg", LMS);
const bonMarchePostcardBag = work(
  "bon-marche-postcard-bag",
  "Bon Marché Postcard Bag",
  "jpg",
  M,
);
const bonMarchePostcardShoes = work(
  "bon-marche-postcard-shoes",
  "Bon Marché Postcard Shoes",
  "jpg",
  M,
);
const bonMarcheSign = work("bon-marche-sign", "Bon Marché Sign", "jpg", L);
const bonMarchePostcardBagWordy = work(
  "bon-marche-postcard-bag-wordy",
  "Bon Marché Postcard Bag, Wordy Version",
  "jpg",
  M,
);
const bonMarchePostcardPillow = work(
  "bon-marche-postcard-pillow",
  "Bon Marché Postcard Pillow",
  "jpg",
  M,
);
const iluma = work("iluma", "Iluma", "jpg", LMS);
const panericaPoster = work("panerica-poster", '"Panerica" Poster', "png", LS);
//const webDevelopment = work("web-development", "Web Development", "png", S);
const seashellPattern = work(
  "seashell-pattern",
  "Seashell Pattern",
  "jpg",
  LMS,
);
const christmasOrnaments = work(
  "christmas-ornaments",
  "Christmas Ornaments",
  "jpg",
  LMS,
);
const coralPattern = work("coral-pattern", "Coral Pattern", "jpg", LMS);
const colorfulFishPattern = work(
  "colorful-fish-pattern",
  "Colorful Fish Pattern",
  "jpg",
  LMS,
);
const flaxGranolaInfographic = work(
  "flax-granola-infographic",
  "Flax Granola Infographic",
  "jpg",
  LMS,
);
const flyrodCover = work("flyrod-cover", "Flyrod Cover", "avif", M);
const goingGreenWithConstantine = work(
  "going-green-with-constantine",
  "Going Green with Constantine",
  "jpg",
  LMS,
);
const junkFoodPattern = work(
  "junk-food-pattern",
  "Junk Food Pattern",
  "jpg",
  LS,
);
const pinkFloralPattern = work(
  "pink-floral-pattern",
  "Pink Floral Pattern",
  "png",
  L,
);
const littleWomen = work("little-women", "Little Women", "jpg", LS);
const pinkAutumnLeavesPumpkins = work(
  "pig-autumn-leaves-pumpkins",
  "Pig, Autumn Leaves and Pumpkins",
  "jpg",
  L,
);
const flaxGranolaBag = work("flax-granola-bag", "Flax Granola Bag", "png", L);
const yaztzeePoster = work("yaztzee-poster", "Yaztzee Poster", "png", L);
const strangeAnimalPoster = work(
  "strange-animal-poster",
  "Strange Animal Poster",
  "png",
  L,
);
const astoriaSpringfestPoster = work(
  "astoria-springfest-poster",
  "Astoria Springfest Poster",
  "png",
  L,
);
const starfishWine = work("starfish-wine", "Starfish Wine", "png", L);
const britishTable = work("british-table", "British Table", "png", L);
const irelandMap = work("ireland-map", "Ireland Map", "png", L);

const boloCat = work("bolo-cat", "Cat with Guitar", "png");
const celloDog = work("cello-dog", "Cello Dog", "jpg", LS);
const angel = work("angel", "Angel", "png", LS);
const scatCatCover = work("scat-cat-cover", "Scat Cat Cover", "png", L);

const filmPosters: Project = {
  slug: "film-posters",
  title: "Film Posters",
  works: [
    lightstreetPoster,
    octopusPoster,
    allIsWellPoster,
    allIsWellPosterAlt,
    noPetsPoster,
    panericaPoster,
    yaztzeePoster,
    strangeAnimalPoster,
  ],
  cover:
    lightstreetPoster.images?.small ||
    lightstreetPoster.images?.medium ||
    lightstreetPoster.images?.large ||
    "",
  coverPosition: "center",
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
    pinkFloralPattern.images?.small ||
    pinkFloralPattern.images?.medium ||
    pinkFloralPattern.images?.large ||
    "",
};
const bread: Project = {
  slug: "bread",
  title: "Columbia County Bread & Granola",
  works: [
    flaxGranola,
    breadTestimonial,
    flaxGranolaInfographic,
    granolaLabel,
    flaxGranolaBag,
  ],
  cover:
    flaxGranola.images.small ||
    flaxGranola.images.medium ||
    flaxGranola.images.large ||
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
    scatCatCover,
    flyrodCover,
    goingGreenWithConstantine,
    littleWomen,
    pinkAutumnLeavesPumpkins,
  ],
  cover:
    scatCatCover.images?.small ||
    scatCatCover.images?.medium ||
    scatCatCover.images?.large ||
    "",
};
export const graphicDesignPage: PortfolioCategoryPage = {
  slug: "graphic-design",
  label: "Graphic Design",
  layout: "grid",
  items: [
    filmPosters,
    bookCovers,
    bread,
    patterns,
    //webDevelopment,
    astoriaSpringfestPoster,
    starfishWine,
    britishTable,
    irelandMap,
    bonMarche,
    iluma,
  ],
};

const childrensIllustrationPage: PortfolioCategoryPage = {
  slug: "illustration",
  label: "Illustration",
  layout: "masonry",
  hoverTitles: false,
  items: [
    work("christmas-card-2026", "Christmas Card 2026", "png", L),
    work("central-park", "Central Park"),
    work("king-and-lady", "King and Lady", "png", L),
    work("street", "Street Scene"),
    work("egg-ham-and-chips", "Egg, Ham, and Chips"),
    boloCat,
    work("flyrod-rainbow-trout", "Rainbow Trout"),
    work("ocean-creatures-pattern", "Ocean Creatures Pattern", "jpg", LMS),
    work("millionaire-shortbread", "Millionaire Shortbread"),
    work("christmas-card-2025", "Christmas Card 2025", "png"),
    work("austen-puzzle", "Austen Puzzle"),
    work("sunhead", "Sunhead", "jpg", LS),
    angel,
    work("star-dress", "Star Dress"),
    littleWomen,
    work("industrial-street", "Industrial Street", "png"),
    work("ouija", "Ouija", "png"),
    beetleParty,
    work("irish-stew", "Irish Stew"),
    christmasOrnaments,
    work("girls-running", "Girls Running"),
    work("octopus-builder", "Octopus Builder"),
    seashellPattern,
    work("toy-robot-bookshelf", "Toy Robot Bookshelf"),
    scatCatCover,
    work("astoria-park", "Astoria Park"),
    work("monks", "Monks", "png", L),
    work("constantine", "Constantine"),
    coralPattern,
    colorfulFishPattern,
    flyrodCover,
    work("girl-and-dog-soccer", "Girl and Dog Playing Soccer", "jpg", L),
    goingGreenWithConstantine,
    work("haunted-interior", "Haunted Interior", "jpg", L),
    junkFoodPattern,
    work("pig-and-pumpkins", "Pig and Pumpkins", "png", L),
    celloDog,
    pinkAutumnLeavesPumpkins,
    work("pig-in-vegetable-garden", "Pig in Vegetable Garden", "png"),
    pinkFloralPattern,
    work("submarine-coral-reef", "Submarine Coral Reef", "jpg", LS),
    work("underwater-diver", "Underwater Diver"),
    work("underwater-mermaid", "Underwater Mermaid", "png", L),
    work("window-display", "Window Display", "jpg", L),
    work("battleship", "Battleship"),
    work("western", "Western"),
    work("holy-scribe", "Holy Scribe", "png", L),
  ],
};

export const fineArtsPage: PortfolioCategoryPage = {
  slug: "fine-arts",
  label: "Fine Arts",
  layout: "masonry",
  items: [
    work("highway-vape", "Smoke Break"),
    work("pumpkin", "Pumpkin", "jpg", L),
    boloCat,
    work("tarantula", "Tarantula", "png"),
    angel,
    work("self-portrait-kitchen", "Self Portrait, Kitchen"),
    work("self-portrait", "Self Portrait", "jpg", LS),
    work("ashes-comic", "Ashes Comic", "png", L),
    work("dilbert-tattoo", "Dilbert Tattoo", "png", L),
    work("hot-dog-woman", "Hot Dog Woman", "png", L),
    work("mr-scribble-cover", "Mr. Scribble Cover", "jpg", L),
    work("pool-man", "Pool Man", "png", L),
    work("cento", "Cento", "png", LS),
    work("highway", "Highway", "png", L),
  ],
};

export const portfolioPages: PortfolioCategoryPage[] = [
  graphicDesignPage,
  childrensIllustrationPage,
  //fineArtsPage,
];

export const projects = [
  ...new Map(
    portfolioPages
      .flatMap((page) => page.items)
      .filter((item): item is Project => "works" in item)
      .map((project) => [project.slug, project]),
  ).values(),
];

export const worksBySlug = new Map(
  [
    ...portfolioPages
      .flatMap((page) => page.items)
      .flatMap((item) => ("works" in item ? item.works : [item])),
  ].map((item) => [item.slug, item]),
);
