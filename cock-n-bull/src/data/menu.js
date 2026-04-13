const S = (path) => `https://images.unsplash.com/${path}?q=80&w=500&fit=crop`

export const CATEGORIES = [
  'CNB Specials',
  'Shawarma & Rolls',
  'Paratha Rolls',
  'Burgers',
  'Platters',
  'Sandwiches',
  'Pizza',
  'Steaks',
  'Chinese',
  'Rice',
  'Pasta',
  'Fries & Sides',
  'Drinks',
]

export const ITEMS = [
  /* ── CNB SPECIALS ─────────────────────────────── */
  { id: 1,  name: "Crunch 'N' Munch",        category: 'CNB Specials',    price: 850,  popular: true,  img: S('photo-1626645738596-fdd38760fb83') },
  { id: 2,  name: 'Craving Chicken',          category: 'CNB Specials',    price: 900,  popular: false, img: S('photo-1604908176997-125f25cc6f3d') },
  { id: 3,  name: 'BBQ Snackits',             category: 'CNB Specials',    price: 1250, popular: true,  img: S('photo-1544025162-8e1da48373b9') },
  { id: 4,  name: 'CNB Tarragon Special',     category: 'CNB Specials',    price: 1200, popular: false, img: S('photo-1529006557810-274b9b2fc783') },

  /* ── SHAWARMA & ROLLS ─────────────────────────── */
  { id: 5,  name: 'Chicken Shawarma',         category: 'Shawarma & Rolls', price: 300, popular: true,  img: S('photo-1648838779672-00995fa69046') },
  { id: 6,  name: 'Chicken Shawarma Special', category: 'Shawarma & Rolls', price: 350, popular: false, img: S('photo-1626230249826-64195156f48a') },
  { id: 7,  name: 'Beef Shawarma',            category: 'Shawarma & Rolls', price: 320, popular: false, img: S('photo-1565557623262-b51c2513a641') },
  { id: 8,  name: 'Beef Shawarma Special',    category: 'Shawarma & Rolls', price: 370, popular: false, img: S('photo-1662125575517-e2518e38bbec') },
  { id: 9,  name: 'Zinger Shawarma',          category: 'Shawarma & Rolls', price: 300, popular: true,  img: S('photo-1634629456485-bb9d0f4d34fb') },
  { id: 10, name: 'Zinger Shawarma Special',  category: 'Shawarma & Rolls', price: 350, popular: false, img: S('photo-1585238342024-78d387f4a707') },

  /* ── PARATHA ROLLS ────────────────────────────── */
  { id: 11, name: 'Chicken Paratha Roll',       category: 'Paratha Rolls', price: 340, popular: true,  img: S('photo-1626230249826-64195156f48a') },
  { id: 12, name: 'Chicken Cheese Paratha Roll',category: 'Paratha Rolls', price: 390, popular: false, img: S('photo-1565557623262-b51c2513a641') },
  { id: 13, name: 'Beef Paratha Roll',          category: 'Paratha Rolls', price: 360, popular: false, img: S('photo-1662125575517-e2518e38bbec') },
  { id: 14, name: 'Beef Cheese Paratha Roll',   category: 'Paratha Rolls', price: 410, popular: false, img: S('photo-1648838779672-00995fa69046') },
  { id: 15, name: 'Zinger Paratha Roll',        category: 'Paratha Rolls', price: 340, popular: false, img: S('photo-1634629456485-bb9d0f4d34fb') },
  { id: 16, name: 'CNB Paratha Kebab',          category: 'Paratha Rolls', price: 380, popular: true,  img: S('photo-1529006557810-274b9b2fc783') },

  /* ── BURGERS ──────────────────────────────────── */
  { id: 17, name: 'Zinger Burger',          category: 'Burgers', price: 350, popular: true,  img: S('photo-1615486171448-4e375267151e') },
  { id: 18, name: 'Grilled Breast Burger',  category: 'Burgers', price: 380, popular: false, img: S('photo-1586816001966-79b736744398') },
  { id: 19, name: 'Beef Burger',            category: 'Burgers', price: 400, popular: true,  img: S('photo-1568901346375-23c9450c58cd') },
  { id: 20, name: 'Stuffed Cheese Burger',  category: 'Burgers', price: 450, popular: false, img: S('photo-1553979459-d2229ba7433b') },
  { id: 21, name: 'Reef Burger',            category: 'Burgers', price: 420, popular: false, img: S('photo-1594212699903-ec8a3eca50f5') },

  /* ── PLATTERS ─────────────────────────────────── */
  { id: 22, name: 'Chicken Shawarma Platter',         category: 'Platters', price: 650,  popular: true,  img: S('photo-1551782450-17144efb9c50') },
  { id: 23, name: 'Chicken Shawarma Platter Special', category: 'Platters', price: 700,  popular: false, img: S('photo-1544025162-8e1da48373b9') },
  { id: 24, name: 'Beef Shawarma Platter',            category: 'Platters', price: 700,  popular: false, img: S('photo-1529006557810-274b9b2fc783') },
  { id: 25, name: 'Beef Shawarma Platter Special',    category: 'Platters', price: 750,  popular: false, img: S('photo-1662125575517-e2518e38bbec') },
  { id: 26, name: 'Zinger Platter',                  category: 'Platters', price: 650,  popular: false, img: S('photo-1626645738596-fdd38760fb83') },
  { id: 27, name: 'Zinger Platter Special',           category: 'Platters', price: 700,  popular: false, img: S('photo-1604908176997-125f25cc6f3d') },

  /* ── SANDWICHES ───────────────────────────────── */
  { id: 28, name: 'Club Sandwich',            category: 'Sandwiches', price: 400, popular: true,  img: S('photo-1484723091739-30a097e8f929') },
  { id: 29, name: 'Grilled Breast Sandwich',  category: 'Sandwiches', price: 380, popular: false, img: S('photo-1550507992-eb63ffee0224') },
  { id: 30, name: 'Zinger Sandwich',          category: 'Sandwiches', price: 350, popular: true,  img: S('photo-1528735602780-2552fd46c7af') },
  { id: 31, name: 'Zinger Sandwich Special',  category: 'Sandwiches', price: 400, popular: false, img: S('photo-1567206563064-6f80f40a2153') },

  /* ── PIZZA ────────────────────────────────────── */
  { id: 32, name: 'Chicken Tikka Pizza',  category: 'Pizza', price: 850,  popular: true,  img: S('photo-1565299624946-b28f40a0ae38') },
  { id: 33, name: 'BBQ Chicken Pizza',    category: 'Pizza', price: 950,  popular: true,  img: S('photo-1604382354936-07c5d9983bd3') },
  { id: 34, name: 'Pepperoni Pizza',      category: 'Pizza', price: 900,  popular: false, img: S('photo-1628840042765-356cda07504e') },
  { id: 35, name: 'Margherita Pizza',     category: 'Pizza', price: 750,  popular: false, img: S('photo-1513104890138-7c749659a591') },
  { id: 36, name: 'Veggie Pizza',         category: 'Pizza', price: 700,  popular: false, img: S('photo-1590947132387-155cc02f3212') },

  /* ── STEAKS ───────────────────────────────────── */
  { id: 37, name: 'Classic American Steak w/ Fried Rice', category: 'Steaks', price: 1400, popular: true,  img: S('photo-1558030006-450675393462') },
  { id: 38, name: 'Mushroom Steak w/ Fried Rice',         category: 'Steaks', price: 1350, popular: false, img: S('photo-1600891964092-4316c288032e') },
  { id: 39, name: 'Black Pepper Steak',                   category: 'Steaks', price: 1300, popular: false, img: S('photo-1546833999-b9f581a1996d') },
  { id: 40, name: 'Mexican Steak',                        category: 'Steaks', price: 1350, popular: false, img: S('photo-1594998893017-361fd70ba7ea') },

  /* ── CHINESE ──────────────────────────────────── */
  { id: 41, name: 'Almond Chicken w/ Fried Rice',       category: 'Chinese', price: 700, popular: false, img: S('photo-1585032226651-759b368d7246') },
  { id: 42, name: 'Chicken Chilli Dry w/ Fried Rice',   category: 'Chinese', price: 680, popular: true,  img: S('photo-1563245372-f21724e3856d') },
  { id: 43, name: 'Butter Chicken w/ Fried Rice',       category: 'Chinese', price: 720, popular: false, img: S('photo-1603894584373-5ac82b2ae398') },
  { id: 44, name: 'Beef Chilli Dry w/ Fried Rice',      category: 'Chinese', price: 700, popular: false, img: S('photo-1525351484163-7529414344d8') },
  { id: 45, name: 'Chicken Manchurian w/ Fried Rice',   category: 'Chinese', price: 680, popular: false, img: S('photo-1550151608-bfb527840134') },
  { id: 46, name: 'Chicken Chow Mein',                  category: 'Chinese', price: 600, popular: true,  img: S('photo-1569050467447-ce54b3bbc37d') },

  /* ── RICE ─────────────────────────────────────── */
  { id: 47, name: 'Chicken Rice',    category: 'Rice', price: 450, popular: false, img: S('photo-1603133872878-684f208fb84b') },
  { id: 48, name: 'Vegetable Rice',  category: 'Rice', price: 350, popular: false, img: S('photo-1512058564366-18510be2db19') },
  { id: 49, name: 'CNB Special Rice',category: 'Rice', price: 550, popular: true,  img: S('photo-1596797038530-2c107229654b') },

  /* ── PASTA ────────────────────────────────────── */
  { id: 50, name: 'Chicken Alfredo Pasta',  category: 'Pasta', price: 550, popular: true,  img: S('photo-1621996346565-e3dbc646d9a9') },
  { id: 51, name: 'Arabiata Pasta',         category: 'Pasta', price: 500, popular: false, img: S('photo-1473093295043-cdd812d0e601') },

  /* ── FRIES & SIDES ────────────────────────────── */
  { id: 52, name: 'Regular Fries',       category: 'Fries & Sides', price: 200, popular: false, img: S('photo-1573080496219-bb080dd4f877') },
  { id: 53, name: 'Large Fries',         category: 'Fries & Sides', price: 280, popular: false, img: S('photo-1541592106381-b31e9677c0e5') },
  { id: 54, name: 'Loaded Cheese Fries', category: 'Fries & Sides', price: 380, popular: true,  img: S('photo-1585109649139-366814dd27ef') },
  { id: 55, name: 'Coleslaw',            category: 'Fries & Sides', price: 150, popular: false, img: S('photo-1512621776951-a57141f2eefd') },

  /* ── DRINKS ───────────────────────────────────── */
  { id: 56, name: 'Water (Small)',      category: 'Drinks', price: 60,  popular: false, img: S('photo-1605810711744-bfaf702dc677') },
  { id: 57, name: 'Soft Drink (Small)', category: 'Drinks', price: 80,  popular: false, img: S('photo-1544145945-f90425340c7e') },
  { id: 58, name: 'Soft Drink (Large)', category: 'Drinks', price: 120, popular: false, img: S('photo-1622483767028-3f66f32aef97') },
  { id: 59, name: 'Fresh Juice',        category: 'Drinks', price: 200, popular: true,  img: S('photo-1600271886742-f049cd451bba') },
]
