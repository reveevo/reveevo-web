const { getVehicleForListing } = require('./vehicles');
const { VEHICLES } = require('./rates');

// Subcategory ids in the hosted listing-categories config (Console), 16 Dec 2026
const CONSOLE_SUBCATEGORY_IDS = [
  'Armchair',
  'Art',
  'Bench',
  'Bookshelf',
  'DYI-tools',
  'Entryway',
  'Hammock',
  'Lighting',
  'Lock',
  'Outdoor-planters',
  'Serving',
  'Sport',
  'Sports-kids',
  'TV-console',
  'Tableware',
  'Vanity',
  'accessories-bathroom',
  'bar-cart',
  'bar-stool',
  'bassinet',
  'bed',
  'bed-kids',
  'bedside',
  'blanket',
  'books',
  'boxes-storage',
  'cabinet-bathroom',
  'cabinet-dining',
  'camping',
  'candles',
  'car-seat',
  'carpet',
  'chair-dining',
  'chair-office',
  'closet',
  'coffee-table',
  'complete-bed',
  'console-table',
  'cookware',
  'couch',
  'crib',
  'curtains',
  'cutlery',
  'decor-other',
  'desk',
  'desk-and-chair',
  'desk-kids',
  'dining-table',
  'dining-table-chairs',
  'dresser',
  'frames',
  'glasses',
  'hangers',
  'high-chair-baby',
  'laundry',
  'luggage',
  'mattress',
  'mirro',
  'music-equipment',
  'nursing-chair',
  'office-accessories',
  'office-supplies',
  'organizer',
  'outdoor-dining',
  'outdoor-loung',
  'outdoor-seating',
  'parasol',
  'pillows',
  'plant-artificial',
  'playroom',
  'puff',
  'side-table-living',
  'storage-cabinets',
  'storage-kitchen',
  'stroller',
  'sun-lounger',
  'table-linens',
  'toys',
  'trashbin-bathroom',
  'trashbin-kitch',
  'utensils-kitchen',
  'vases',
  'wall-shelf',
  'workout',
];

const vehicleFor = publicData => getVehicleForListing(publicData).vehicle;

describe('category → vehicle mapping', () => {
  it('has a vehicle for every subcategory in Console', () => {
    const unmapped = CONSOLE_SUBCATEGORY_IDS.filter(
      id => getVehicleForListing({ categoryLevel2: id }).isDefault
    );
    expect(unmapped).toEqual([]);
  });

  it('uses the revised mapping', () => {
    expect(vehicleFor({ categoryLevel2: 'dining-table', table_size: 'small-2-people' })).toBe(
      VEHICLES.PICKUP
    );
    expect(vehicleFor({ categoryLevel2: 'outdoor-dining', table_size: 'small-2-people' })).toBe(
      VEHICLES.PICKUP
    );
    expect(vehicleFor({ categoryLevel2: 'outdoor-dining', table_size: 'large-8-people' })).toBe(
      VEHICLES.TRUCK
    );
    expect(vehicleFor({ categoryLevel2: 'carpet', carpet_size: 'medium' })).toBe(VEHICLES.PICKUP);
    expect(vehicleFor({ categoryLevel2: 'lighting-table' })).toBe(VEHICLES.SEDAN);
    expect(vehicleFor({ categoryLevel2: 'lighting-flooe' })).toBe(VEHICLES.UV);
    expect(vehicleFor({ categoryLevel2: 'mirro' })).toBe(VEHICLES.SUV);
    expect(vehicleFor({ categoryLevel2: 'workout' })).toBe(VEHICLES.HATCHBACK);
  });

  it('maps the subcategories added in December 2026', () => {
    expect(vehicleFor({ categoryLevel2: 'complete-bed', bed_size: 'queen' })).toBe(VEHICLES.VAN);
    expect(vehicleFor({ categoryLevel2: 'complete-bed', bed_size: 'King' })).toBe(VEHICLES.TRUCK);
    expect(vehicleFor({ categoryLevel2: 'console-table' })).toBe(VEHICLES.UV);
    expect(vehicleFor({ categoryLevel2: 'puff' })).toBe(VEHICLES.SUV);
    expect(vehicleFor({ categoryLevel2: 'car-seat' })).toBe(VEHICLES.SUV);
    expect(vehicleFor({ categoryLevel2: 'desk-and-chair' })).toBe(VEHICLES.UV);
    expect(vehicleFor({ categoryLevel2: 'office-accessories' })).toBe(VEHICLES.HATCHBACK);
    expect(vehicleFor({ categoryLevel2: 'outdoor-seating' })).toBe(VEHICLES.VAN);
    expect(vehicleFor({ categoryLevel2: 'Lock' })).toBe(VEHICLES.MOTORCYCLE);
    expect(vehicleFor({ categoryLevel2: 'wall-shelf' })).toBe(VEHICLES.SUV);
    expect(vehicleFor({ categoryLevel2: 'plant-artificial' })).toBe(VEHICLES.SUV);
    expect(vehicleFor({ categoryLevel2: 'luggage' })).toBe(VEHICLES.SEDAN);
    expect(vehicleFor({ categoryLevel2: 'Lighting', lighting_type: 'table-lamp' })).toBe(
      VEHICLES.SEDAN
    );
    expect(vehicleFor({ categoryLevel2: 'Lighting', lighting_type: 'floor-light' })).toBe(
      VEHICLES.UV
    );
    expect(
      vehicleFor({ categoryLevel2: 'dining-table-chairs', table_size: 'medium-4-people' })
    ).toBe(VEHICLES.VAN);
  });

  it('uses the biggest vehicle when the variant is missing', () => {
    expect(vehicleFor({ categoryLevel2: 'carpet' })).toBe(VEHICLES.UV);
    expect(vehicleFor({ categoryLevel2: 'outdoor-dining' })).toBe(VEHICLES.TRUCK);
  });
});
