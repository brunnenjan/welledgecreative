/**
 * Brisa Bahía's own photos, from the backup of their website (November 2025). Only camera shots:
 * the AI renderings and pictures from other places on the old site are left out.
 */
const P = "/proposals/brisa-bahia/photos";
const OLD = "/proposals/brisa-bahia";

export type Photo = { src: string; alt: string };
const ph = (name: string, alt: string): Photo => ({ src: `${P}/${name}.webp`, alt });
const old = (name: string, alt: string): Photo => ({ src: `${OLD}/${name}.webp`, alt });

export const SUITE_PHOTOS = [
  ph("suite-wide", "Suite with two beds under a tall open-beam ceiling"),
  ph("suite-bed", "Bed beside a door to the garden"),
  ph("suite-two-beds", "Both beds and the washbasin between them"),
  ph("suite-view", "View from the suite veranda over the lawn to the sea"),
  ph("suite-hammock", "Hammock on the suite veranda"),
  ph("suite-bathroom", "Washbasin with a stone bowl and open shelves"),
  ph("suite-swan", "Bed with a towel swan by the window"),
  ph("suite-evening", "The suite in the evening"),
  ph("suite-bed-bath", "Bed and bathroom in the evening"),
  ph("suite-entrance", "Entrance of a suite under the palm roof"),
];

export const ROOM_PHOTOS = [
  ph("room-bed", "Private room with a double bed"),
  ph("room-porch", "Hammock on the balcony, palms and surf in front"),
  ph("room-sea-view", "Two windows looking out to the palms and the sea"),
  ph("room-wide", "The room with bed, window and clothes rail"),
  ph("room-corner", "Bed and writing corner"),
  ph("room-windows", "Windows toward the hammock and the water"),
  ph("room-bathroom", "Bathroom with a stone basin"),
  ph("upper-floor", "The open upper floor under the roof beams"),
];

export const BAY_PHOTOS = [
  ph("aerial-bay", "The bay and its roofs from above"),
  ph("aerial-bungalows", "Thatched bungalows among the palms, from above"),
  ph("aerial-coast", "The coast with beach and rainforest"),
  ph("porch-hammock", "A hammock facing the sea"),
  ph("aerial-roofs", "Bungalows in the garden, seen from above"),
  ph("porch-garden", "Veranda, lawn and sea"),
];

export const GALLERY: Photo[] = [
  ph("aerial-bay", "The bay from above"),
  ph("porch-hammock", "A hammock facing the sea"),
  ph("breakfast-sea", "Breakfast with a view of the water"),
  old("yoga-deck", "The yoga deck above the beach"),
  ph("garden-path", "A path through the garden"),
  ph("sunset-coast", "Sunset over the rocks of the bay"),
  ph("lunch-top", "Vegetables, squash and seeds"),
  old("shala", "The shala between the palms"),
  ph("aerial-bungalows", "Bungalows from above"),
  ph("meditation", "A quiet moment on the beach"),
  old("season-turtles-duo", "Turtle hatchlings and a green turtle"),
  ph("lunch-plate", "Lunch served on a banana leaf"),
  ph("night-moon", "Moonlight over the bay"),
  ph("couple-sunset", "Two guests watching the evening sky"),
  ph("breakfast-tray", "Breakfast brought to the veranda"),
  old("season-reef", "Snorkeling over the reef"),
  ph("aerial-coast", "The coast from the air"),
  old("fruit", "Fruit from the bay"),
  ph("lunch-bowl", "A bowl from the kitchen"),
  ph("boats-dock", "Boats at the dock on the coast"),
  old("season-surf", "Swell on the rocks"),
  ph("aerial-capurgana", "A boat leaving Capurganá"),
  old("between", "Palms, sand and surf from above"),
  old("bungalows", "Bungalows in the garden"),
];
