/* Whycoffee: your menu and branches.
   This is the only file you need to edit to change what shows in the
   "Our best sellers" menu and the "Find a branch" section.

   HOW TO ADD A DRINK: copy one { ... }, block and change the words.
     name         The drink's name.
     category     "Hot Coffee", "Iced Coffee", "Cold Brew" (or any other word). Drinks are
                  grouped by this, and a new word makes a new filter button.
     description  One or two short sentences.
     best         true = shows the "Best seller" tag and the Best sellers filter.
     image        A photo link or a file, e.g. "images/menu/americano.jpg".
                  Leave "" to show your logo instead.
     sizes        The sizes you really sell, each with its own price:
                    sizes: [
                        { label: "Regular", volume: "12 oz", price: 120 },
                        { label: "Large",   volume: "16 oz", price: 140 }
                    ]
                  "volume" is optional (leave it out if you don't want to show it).
                  Only list sizes that exist. A drink with one size is fine too.
     price        Use this INSTEAD of sizes when a drink has just one price.
                  Example:  price: 90
                  Menu cards show the lowest price when sizes cost different amounts.

   HOW TO ADD A BRANCH: copy one { ... }, line and change the words.
     city        A new city makes a new filter button.
     image       Photo of the shop, e.g. "images/branches/colon.jpg". "" shows your logo.
     maps        The branch's Google Maps share link. "" searches Google Maps instead.
     status      "" for open, or "soon" to show an "Opening soon" tag.
     about       A short description shown when someone opens the branch. "" uses a default line.
     landmarks   Nearby places, e.g. ["Marina Mall", "Mactan Airport"]. [] hides this row.
     picks       Popular drinks at this branch, e.g. ["Iced Latte", "Cappuccino"].
                 [] shows your best sellers instead.
     tags        Short labels, e.g. ["Students", "Grab-and-go"]. [] hides them. */

/* HOME PAGE PHOTOS
   These fade one after another in the big picture at the top of the page.
   1. Put your shop photos in the images/hero/ folder.
   2. List them below, e.g.  { src: "images/hero/cebu-city.jpg", alt: "Our Cebu City shop" },
   Tips: portrait or square photos crop best, keep the main subject in the
   middle, and keep each file under about 300 KB so the page loads fast.
   The two photos below are placeholders; replace them with your own.
   HERO_SECONDS is how long each photo stays on screen. */

const HERO_SECONDS = 4;

/* The dark photo behind the top section (behind the text and the fading photos).
   Use any picture; a darker overlay is added automatically so the text stays easy
   to read. Leave "" for a plain dark brown background. */
const HERO_BACKGROUND = "images/hero/beans.jpeg";

const HERO_IMAGES = [
    {
        src: "images/hero/shop.jpg",
        alt: "Freshly brewed coffee"
    },
    {
        src: "images/hero/shop1.jpg",
        alt: "Cozy coffee shop interior"
    },
    {
        src: "images/hero/new-flavors.jpg",
        alt: "Freshly brewed coffee"
    },
    {
        src: "images/hero/matcha.jpg",
        alt: "Freshly brewed coffee"
    },
    {
        src: "images/hero/shop2.jpg",
        alt: "Freshly brewed coffee"
    },
    {
        src: "images/hero/whycoffee.jpg",
        alt: "Freshly brewed coffee"
    },
    {
        src: "images/hero/brownies.jpeg",
        alt: "Freshly brewed coffee"
    },
    {
        src: "images/hero/cookies.jpeg",
        alt: "Freshly brewed coffee"
    },
    {
        src: "images/hero/trio.jpeg",
        alt: "Freshly brewed coffee"
    },
    


];

const MENU_ITEMS = [
    {
        name: "Iced Spanish Latte",
        category: "Iced Coffee",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 120 },
            { label: "Medium", volume: "16 oz", price: 139 },
            { label: "Large", volume: "22 oz", price: 149 }
        ],
        best: true,
        description: "Bold, smooth, and beautifully simple. The little cup that starts it all.",
        image: "images/menu/bestsellers/iced-spanish-latte.webp"
    },
    {
        name: "Matcha Latte",
        category: "Non-Coffee",
        best: true,
        description: "Chilled espresso and silky milk. Your sunny-day companion.",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 125 },
            { label: "Medium", volume: "16 oz", price: 144 },
            { label: "Large", volume: "22 oz", price: 154 }
        ],
        image: "images/menu/bestsellers/matcha-latte.webp"
    },
    {
        name: "Ube Biscoff",
        category: "Non-Coffee",
        best: true,
        description: "Creamy ube with Biscoff crunch, a delightful sweet treat.",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 130 },
            { label: "Medium", volume: "16 oz", price: 149 },
            { label: "Large", volume: "22 oz", price: 159 }
        ],
        image: "images/menu/bestsellers/ube-biscoff.webp"
    },

    /* ---- SAMPLE DRINKS: the names, sizes and prices below are made up.
            Replace them with your real menu before sharing the website. ---- */
    {
        name: "Iced Biscoff Latte",
        category: "Iced Coffee",
        best: true,
        description: "Espresso stretched with hot water. Clean, bright, and easy to sip.",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 130 },
            { label: "Medium", volume: "16 oz", price: 149 },
            { label: "Large", volume: "22 oz", price: 159 }
        ],
        image: "images/menu/bestsellers/iced-biscoff-latte.webp"
    },
    {
        name: "Milky Ube",
        category: "Non-Coffee",
        best: true,
        description: "Creamy ube flavor with a smooth, milky sweetness, perfect for relaxing.",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 129 },
            { label: "Medium", volume: "16 oz", price: 148 },
            { label: "Large", volume: "22 oz", price: 158 }
        ],
        image: "images/menu/bestsellers/milky-ube.webp"
    },
    {
        name: "Matcha Biscoff",
        category: "Non-Coffee",
        best: true,
        description: "Steeped slowly, served cold. Mellow and low in bitterness.",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 129 },
            { label: "Medium", volume: "16 oz", price: 148 },
            { label: "Large", volume: "22 oz", price: 158 }
        ],
        image: "images/menu/bestsellers/matcha-biscoff.webp"
    },
    {
        name: "Milky Pistachio",
        category: "Non-Coffee",
        best: true,
        description: "Creamy pistachio flavor with a smooth, milky sweetness to indulge your senses.",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 129 },
            { label: "Medium", volume: "16 oz", price: 148 },
            { label: "Large", volume: "22 oz", price: 158 }
        ],
        image: "images/menu/bestsellers/milky-pistachio.webp"
    },
    {
        name: "MatchaBerry",
        category: "Non-Coffee",
        best: true,
        description: "Creamy pistachio flavor with a smooth, milky sweetness to indulge your senses.",
        sizes: [
            { label: "Regular", volume: "12 oz", price: 130 },
            { label: "Medium", volume: "16 oz", price: 149 },
            { label: "Large", volume: "22 oz", price: 159 }
        ],
        image: "images/menu/bestsellers/matcha-berry.webp"
    }
];

const BRANCHES = [
    {
        name: "Bulacao branch",
        city: "Cebu City",
        address: "Add the branch address",
        hours: "Add the opening hours",
        image: "images/branches/bulacao.png",
        maps: "https://maps.app.goo.gl/shLuanSR2Skt9b7C9",
        status: "",
        about: "",
        landmarks: [],
        picks: [],
        tags: []
    },
    {
        name: "Escario branch",
        city: "Cebu City",
        address: "Add the branch address",
        hours: "Add the opening hours",
        image: "images/branches/escario.jpg",
        maps: "https://maps.app.goo.gl/EQFmLH3zgQqTyzc9A",
        status: "",
        about: "",
        landmarks: [],
        picks: [],
        tags: []
    },
    {
        name: "Marina Mall branch",
        city: "Lapu-Lapu City",
        address: "Add the branch address",
        hours: "Add the opening hours",
        image: "images/branches/marina-mall.jpg",
        maps: "https://maps.app.goo.gl/wWbyZBHf6HRC1tVR6",
        status: "",
        about: "",
        landmarks: [],
        picks: [],
        tags: []
    },
    {
        name: "Mactan Newtown branch",
        city: "Lapu-Lapu City",
        address: "Add the branch address",
        hours: "Add the opening hours",
        image: "images/branches/mactan.jpg",
        maps: "https://maps.app.goo.gl/CV8dc2xcG6Vu218n6",
        status: "",
        about: "",
        landmarks: [],
        picks: [],
        tags: []
    },
    {
        name: "Urgello branch",
        city: "Cebu City",
        address: "Add the branch address",
        hours: "Add the opening hours",
        image: "images/branches/urgello.jpg",
        maps: "",
        status: "",
        about: "",
        landmarks: [],
        picks: [],
        tags: []
    },
    {
        name: "Marigondon branch",
        city: "Lapu-Lapu City",
        address: "Add the branch address",
        hours: "Add the opening hours",
        image: "images/branches/Marigondon.jpg",
        maps: "",
        status: "",
        about: "",
        landmarks: [],
        picks: [],
        tags: []
    }
];
