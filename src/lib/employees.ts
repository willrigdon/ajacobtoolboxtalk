const ROSTER = [
  "Andy Abnett",
  "Noah Abnett",
  "Channing Allen",
  "Gary Ball",
  "Daniel Biehn",
  "David Biehn",
  "Brandon Corey Bishop",
  "Chris Brown",
  "Jordan Burns",
  "Ryan Burns",
  "Regnoid Burns",
  "Albert \"Steve\" Campbell",
  "Ashton Canada-Wells",
  "Steven Carlotta",
  "Zachary Cody",
  "Jalyn Cooper",
  "John \"JD\" Crawford",
  "Dennis Feinauer",
  "James Gentry",
  "Kristopher Glennon",
  "Cameron Govan",
  "Roy Jeffers",
  "Roy Jeffers Jr.",
  "Wesley Jeffers",
  "Tyler Johnson",
  "Alex Keiser",
  "Herbert Leonard",
  "David Mayo",
  "David Meade",
  "Levi Meade",
  "Richard Morrow",
  "Chris Nicholas",
  "Christopher Nicholas",
  "Leonard Newkirk",
  "Levi Newkirk",
  "Sean Nichols",
  "Brian Reveal",
  "Robert Reveal",
  "Caleb Stacey",
  "John Stewart",
  "Edwin Suda",
  "Scott Thomas",
  "Victor Turner",
  "Art Wallace",
  "Art Wallace Jr.",
  "Calvin Wallace",
  "Matthew Wenger",
  "Eric Woods Jr",
];

function sortKey(name: string) {
  const cleaned = name.replace(/\s+Jr\.?$/i, "").replaceAll('"', "");
  const parts = cleaned.split(/\s+/);
  const last = parts[parts.length - 1] ?? name;
  return `${last.toLowerCase()} ${cleaned.toLowerCase()}`;
}

export const CREW = [...ROSTER].sort((a, b) => sortKey(a).localeCompare(sortKey(b), "en"));

export const CREW_NAMES = new Set(CREW);

export const OTHER_NAME = "__other__";
