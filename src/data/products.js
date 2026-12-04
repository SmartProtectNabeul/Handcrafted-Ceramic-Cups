/**
 * ============================================================================
 * PRODUCT CATALOG — EASILY EDITABLE DATA FILE
 * ============================================================================
 * HOW TO EDIT THIS CATALOG:
 * 1. Replace every placeholder `name` (e.g. "Cup Model 01") with your real
 *    product name.
 * 2. Replace every placeholder `price` (currently 25 DT) with your real price
 *    in Tunisian Dinars (numeric value, e.g. 18 or 24.5).
 * 3. To remove a cup, delete its object from the `products` array.
 * 4. To add a new cup, copy any entry, give it a unique `id`, place its square
 *    image inside `public/images/cups/`, and update `image`, `name`, and `price`.
 *
 * NOTE ON IMAGES:
 * - Cup 01 to Cup 08 use studio-transformed 1:1 photographs.
 * - Cup 09 to Cup 22 currently use tight 1:1 centered crops of the uploaded
 *   photos (replace those image files in `public/images/cups/` anytime with
 *   studio photographs without touching this code).
 */

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Models' },
  { id: 'wavy', label: 'Wavy Rim Sets' },
  { id: 'heart', label: 'Heart Rim Sets' },
];

export const products = [
  // --- Studio-Transformed Product Photography (Models 01 - 08) ---
  {
    id: 'cup-01',
    name: 'Cup Model 01', // EDITABLE PLACEHOLDER — Enter real product name
    price: 25, // EDITABLE PLACEHOLDER (DT) — Enter real price in Tunisian Dinars
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-01.jpg',
    sourceFile: '099a59fc-7ddd-4d79-8ad7-df675d56cd97.jpg',
    visualNote: 'White wavy cup & saucer, kiwi-green interior, kiwi slice motif',
    photoStyle: 'studio',
    heroFeatured: true,
  },
  {
    id: 'cup-02',
    name: 'Cup Model 02', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-02.jpg',
    sourceFile: '271ca76e-bbe1-4997-9465-36cdadcc96a3.jpg',
    visualNote: 'White wavy cup & saucer, sky-blue interior, blue flowers & navy hearts',
    photoStyle: 'studio',
    heroFeatured: false,
  },
  {
    id: 'cup-03',
    name: 'Cup Model 03', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-03.jpg',
    sourceFile: '31c0dfdd-edc1-45bf-8e95-ad578ee90980.jpg',
    visualNote: 'White wavy cup & saucer, cobalt-blue interior, indigo grape clusters',
    photoStyle: 'studio',
    heroFeatured: false,
  },
  {
    id: 'cup-04',
    name: 'Cup Model 04', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-04.jpg',
    sourceFile: '3451eaf6-b94b-4697-b5a9-296a533e754b.jpg',
    visualNote: 'White wavy cup & saucer, cobalt-blue interior, indigo flowers & sky hearts',
    photoStyle: 'studio',
    heroFeatured: true,
  },
  {
    id: 'cup-05',
    name: 'Cup Model 05', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-05.jpg',
    sourceFile: '37aaf773-50bd-4109-9e4a-5a907f3836a1.jpg',
    visualNote: 'White wavy cup & saucer, cocoa interior, "good morning / Drink coffee" & coffee beans',
    photoStyle: 'studio',
    heroFeatured: true,
  },
  {
    id: 'cup-06',
    name: 'Cup Model 06', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-06.jpg',
    sourceFile: '628d1b11-2ed7-4c39-8436-0f9de4681f67.jpg',
    visualNote: 'White wavy cup & saucer, tangerine-orange interior, orange daisies & leaves',
    photoStyle: 'studio',
    heroFeatured: true,
  },
  {
    id: 'cup-07',
    name: 'Cup Model 07', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-07.jpg',
    sourceFile: '66c8b35f-f7e0-413f-afc7-717944978a96.jpg',
    visualNote: 'White wavy cup & saucer, tangerine-orange interior, abstract terracotta spots',
    photoStyle: 'studio',
    heroFeatured: false,
  },
  {
    id: 'cup-08',
    name: 'Cup Model 08', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-08.jpg',
    sourceFile: '7c3cb804-98a1-4112-9a8f-8e9173f9f696.jpg',
    visualNote: 'White wavy cup & saucer, crimson-red interior, hand-painted strawberries',
    photoStyle: 'studio',
    heroFeatured: false,
  },

  // --- Uploaded Catalog Models (1:1 Cropped Originals: Models 09 - 22) ---
  {
    id: 'cup-09',
    name: 'Cup Model 09', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-09.jpg',
    sourceFile: 'a49c1e66-56e7-48c6-89e1-369e8c081f98.jpg',
    visualNote: 'White wavy cup & saucer, crimson-red interior, cursive "love" & red hearts',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-10',
    name: 'Cup Model 10', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-10.jpg',
    sourceFile: 'cba23468-d49e-43c1-aaef-364f752ee15d.jpg',
    visualNote: 'White wavy cup & saucer, sunny yellow interior, yellow smiley faces',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-11',
    name: 'Cup Model 11', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-11.jpg',
    sourceFile: 'e3c9240a-022c-4589-9520-5b765d44b19f.jpg',
    visualNote: 'White wavy cup & saucer, crimson-red interior, red cherries & dots',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-12',
    name: 'Cup Model 12', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-12.jpg',
    sourceFile: 'f057ac36-464e-4584-8cf5-cd3d45f10045.jpg',
    visualNote: 'White wavy cup & saucer, cocoa-mauve interior, brown teddy bear heads',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-13',
    name: 'Cup Model 13', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'wavy',
    categoryLabel: 'Wavy Rim · Cup & Saucer',
    image: '/images/cups/cup-13.jpg',
    sourceFile: 'f2af73d9-685b-4696-a468-ab86af2ea54c.jpg',
    visualNote: 'White wavy cup & saucer, sunny yellow interior, hand-painted lemons',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-14',
    name: 'Cup Model 14', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-14.jpg',
    sourceFile: '102c1e61-87d7-415e-bb72-4084484d57f0.jpg',
    visualNote: 'Cream heart cup & saucer, yellow interior, yellow flowers with red dots',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-15',
    name: 'Cup Model 15', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-15.jpg',
    sourceFile: '15e52952-8a39-4627-9c6f-ef9acb6b706e.jpg',
    visualNote: 'Cream heart cup & saucer, plum-mauve interior, blush pink cosmos',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-16',
    name: 'Cup Model 16', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-16.jpg',
    sourceFile: '1b7ac736-1607-4d8c-b6ae-14166965eefc.jpg',
    visualNote: 'Cream heart cup & saucer, rose-pink interior, fine green berry sprigs',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-17',
    name: 'Cup Model 17', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-17.jpg',
    sourceFile: '82bf8d16-60c6-42f5-a793-f851e8109330.jpg',
    visualNote: 'Cream heart cup & saucer, dusty rose interior, red-outlined flowers & hearts',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-18',
    name: 'Cup Model 18', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-18.jpg',
    sourceFile: '8865f097-04fe-46bf-aa5f-443ffa675562.jpg',
    visualNote: 'Cream heart cup & saucer, dusty rose interior, brown paw prints',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-19',
    name: 'Cup Model 19', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-19.jpg',
    sourceFile: '9949f383-d25d-4d9d-a57d-0cd54806d051.jpg',
    visualNote: 'Cream heart cup & saucer, crimson-red interior, large mauve-brown daisies',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-20',
    name: 'Cup Model 20', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-20.jpg',
    sourceFile: 'ddcb7cea-5201-4c21-8156-bde35d4b5c4d.jpg',
    visualNote: 'Cream heart cup & saucer, black interior, leopard spot motif',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-21',
    name: 'Cup Model 21', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-21.jpg',
    sourceFile: 'fafc7bc4-1f3d-4101-8451-f6a1fd5d412d.jpg',
    visualNote: 'Cream heart cup & saucer, dusty rose interior, coral tulips & blue dots',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
  {
    id: 'cup-22',
    name: 'Cup Model 22', // EDITABLE PLACEHOLDER
    price: 25, // EDITABLE PLACEHOLDER (DT)
    currency: 'DT',
    category: 'heart',
    categoryLabel: 'Heart Rim · Cup & Saucer',
    image: '/images/cups/cup-22.jpg',
    sourceFile: 'ff4b6cbb-d100-4673-91c3-d42b7704c613.jpg',
    visualNote: 'Blue vertical striped heart cup (navy interior) & "Je t\'aime" heart saucer',
    photoStyle: 'original-crop',
    heroFeatured: false,
  },
];
