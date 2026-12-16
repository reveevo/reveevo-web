const { VEHICLES } = require('./rates');

const { MOTORCYCLE, HATCHBACK, SEDAN, SUV, PICKUP, UV, VAN, TRUCK } = VEHICLES;

// Beds and mattresses go by size
const BED_SIZES = {
  field: 'bed_size',
  options: { matrimonial: VAN, queen: VAN, single: VAN, King: TRUCK },
  fallback: TRUCK,
};

// Tables go by the number of people
const TABLE_SIZES = {
  field: 'table_size',
  options: {
    'small-2-people': PICKUP,
    'medium-4-people': VAN,
    'large-6-people': VAN,
    'large-8-people': TRUCK,
  },
  fallback: TRUCK,
};

// Carpets go by size (shared by the current and the old subcategory id)
const CARPETS = {
  field: 'carpet_size',
  options: { small: HATCHBACK, medium: PICKUP, large: UV },
  fallback: UV,
};

/**
 * Category → vehicle mapping.
 * Source: "Updated shipping table" spreadsheet (15 Dec 2026), sheet "Category mapping".
 *
 * Keyed by the subcategory id (listing's publicData.categoryLevel2) from the hosted
 * listing-categories config. Some subcategories depend on a listing field (the "variant"):
 * { field, options: { [option]: vehicle }, fallback }. The fallback is used when the variant is
 * missing or unknown, and it's the biggest vehicle of that subcategory (the spreadsheet's rule).
 */
const SUBCATEGORY_VEHICLES = {
  // Bedroom
  bed: BED_SIZES,
  'complete-bed': BED_SIZES,
  Bench: UV,
  bedside: { field: 'number', options: { one: HATCHBACK, two: SUV }, fallback: SUV },
  closet: UV,
  dresser: UV,
  mattress: BED_SIZES,
  Vanity: UV,

  // Living room
  Armchair: UV,
  Bookshelf: VAN,
  'coffee-table': UV,
  'console-table': UV,
  couch: {
    field: 'couch_type',
    options: {
      '2-seater': UV,
      '3-seater': TRUCK,
      '4-seater': TRUCK,
      'l-shaped': TRUCK,
      'sofa-bed': TRUCK,
    },
    fallback: TRUCK,
  },
  puff: SUV,
  'side-table-living': HATCHBACK,
  'TV-console': UV,

  // Dining
  'bar-cart': UV,
  'bar-stool': SUV,
  'cabinet-dining': UV,
  'chair-dining': {
    field: 'number_of_chairs',
    options: { one: HATCHBACK, two: SUV, four: PICKUP, six: PICKUP, eight: PICKUP },
    fallback: PICKUP,
  },
  'dining-table': TABLE_SIZES,
  // Not in the spreadsheet: same as Dining Table
  'dining-table-chairs': TABLE_SIZES,

  // Kitchen
  cookware: HATCHBACK,
  cutlery: MOTORCYCLE,
  glasses: HATCHBACK,
  'storage-kitchen': SEDAN,
  'utensils-kitchen': MOTORCYCLE,
  Serving: SEDAN,
  Tableware: HATCHBACK,
  'trashbin-kitch': HATCHBACK,

  // Baby & Kids
  bassinet: SUV,
  'bed-kids': VAN,
  'car-seat': SUV,
  crib: UV,
  'desk-kids': SUV,
  'high-chair-baby': SUV,
  'nursing-chair': UV,
  playroom: SUV,
  'Sports-kids': SUV,
  stroller: SEDAN,
  toys: HATCHBACK,

  // Bathroom
  'accessories-bathroom': MOTORCYCLE,
  'cabinet-bathroom': UV,
  laundry: HATCHBACK,
  'trashbin-bathroom': HATCHBACK,

  // Office
  desk: UV,
  'chair-office': SUV,
  'desk-and-chair': UV,
  'office-accessories': HATCHBACK,
  'office-supplies': HATCHBACK,

  // Outdoor
  'outdoor-loung': TRUCK,
  'outdoor-dining': TABLE_SIZES,
  'outdoor-seating': VAN,
  Hammock: PICKUP,
  'sun-lounger': VAN,
  parasol: PICKUP,
  'Outdoor-planters': SUV,

  // Storage
  Entryway: PICKUP,
  hangers: HATCHBACK,
  Lock: MOTORCYCLE,
  'boxes-storage': HATCHBACK,
  'storage-cabinets': UV,
  organizer: SUV,
  'wall-shelf': SUV,

  // Textiles
  blanket: MOTORCYCLE,
  carpet: CARPETS,
  // Old subcategory id of carpets (before it was renamed in Console)
  carpets: CARPETS,
  curtains: HATCHBACK,
  'table-linens': MOTORCYCLE,

  // Decor
  Art: SUV,
  'plant-artificial': SUV,
  candles: MOTORCYCLE,
  books: HATCHBACK,
  // Lamps go by type
  Lighting: {
    field: 'lighting_type',
    options: { 'table-lamp': SEDAN, 'floor-light': UV },
    fallback: UV,
  },
  // Old subcategory ids of lamps, kept for listings created before the change in Console
  'lighting-table': SEDAN,
  'lighting-flooe': UV,
  lighting: UV,
  mirro: SUV,
  'decor-other': HATCHBACK,
  frames: HATCHBACK,
  pillows: HATCHBACK,
  vases: HATCHBACK,

  // Hobbies
  'DYI-tools': HATCHBACK,
  luggage: SEDAN,
  'music-equipment': SUV,
  camping: SUV,
  Sport: SUV,
  workout: HATCHBACK,
};

// Used if the listing's subcategory is not in the mapping (e.g. a new subcategory in Console).
const DEFAULT_VEHICLE = VAN;

/**
 * Returns the vehicle needed to deliver the listing.
 *
 * @param {Object} publicData listing's public data
 * @returns {{ vehicle: string, isDefault: boolean }}
 */
const getVehicleForListing = publicData => {
  const mapping = SUBCATEGORY_VEHICLES[publicData?.categoryLevel2];
  if (!mapping) {
    return { vehicle: DEFAULT_VEHICLE, isDefault: true };
  }
  if (typeof mapping === 'string') {
    return { vehicle: mapping, isDefault: false };
  }
  const variant = publicData?.[mapping.field];
  return { vehicle: mapping.options[variant] || mapping.fallback, isDefault: false };
};

module.exports = { SUBCATEGORY_VEHICLES, DEFAULT_VEHICLE, getVehicleForListing };
