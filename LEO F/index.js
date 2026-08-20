const products=[
 {id:"guilty",name:"Guilty",price:820,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/guilty.png"},
 {id:"bamboo",name:"Bamboo",price:1500,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/bamboo.png"},
 {id:"gorgeous-jasmine",name:"Gorgeous Jasmine",price:1200,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gorgeous-jasmine.png"},
 {id:"gorgeous-gardenia",name:"Gorgeous Gardenia",price:1000,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gorgeous-gardenia.png"},
 {id:"gorgeous-magnolia",name:"Gorgeous Magnolia",price:1200,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gorgeous-magnolia.png"},
 {id:"flora-orchid",name:"Flora Orchid",price:1200,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/flora-orchid.png"},
 {id:"intense-oud",name:"Intense Oud",price:1000,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/intense-oud.png"},
 {id:"one-man-show",name:"One Man Show",price:1000,brand:"Jacques Bogart",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/one-man-show.png"},
 {id:"gentleman",name:"Gentleman",price:1000,brand:"Givenchy",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gentleman.png"},
 {id:"mmw",name:"MMW",price:1500,brand:"Givenchy",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/mmw.png"},
 {id:"imperial-valley",name:"Imperial Valley",price:2000,brand:"Gissah",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/imperial-valley.png"},
 {id:"hugo",name:"Hugo",price:1000,brand:"Hugo Boss",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/hugo.png"},
 {id:"boss-bottled-scent",name:"Boss Bottled Scent",price:1000,brand:"Hugo Boss",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/boss-bottled-scent.png"},
 {id:"terre-de-hermes",name:"Terre de Hermes",price:1000,brand:"Hermes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/terre-de-hermes.png"},
 {id:"pour-homme-issey-miyake",name:"Poure Homme",price:1000,brand:"Issey Miyake",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/pour-homme-issey-miyake.png"},
 {id:"oud-for-greatness",name:"Oud for greatness",price:2000,brand:"Initio Parfums",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-for-greatness.png"},
 {id:"side-effect",name:"Side effect",price:2000,brand:"Initio Parfums",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/side-effect.png"},
 {id:"classic-black",name:"Classic Black",price:600,brand:"Jaguar",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/classic-black.png"},
 {id:"classic-blue",name:"Classic Blue",price:1000,brand:"Jaguar",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/classic-blue.png"},
 {id:"neroli-and-basil",name:"Neroli And Basil",price:1200,brand:"Jo Malone London",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/neroli-and-basil.png"},
 {id:"wood-sage-and-sea-salt",name:"Wood Sage And Sea Salt",price:1000,brand:"Jo Malone London",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wood-sage-and-sea-salt.png"},
 {id:"peony-and-blush-suede",name:"Peony And Blush Suede",price:1000,brand:"Jo Malone London",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/peony-and-blush-suede.png"},
 {id:"le-male-elixir",name:"Le Male Elixir",price:1500,brand:"Jean Paul Gaultier",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/le-male-elixir.png"},
 {id:"ultra-male",name:"Ultra Male",price:1000,brand:"Jean Paul Gaultier",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/ultra-male.png"},
 {id:"divine-for-her",name:"Divine For Her",price:1200,brand:"Jean Paul Gaultier",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/divine-for-her.png"},
 {id:"oud-bouquet",name:"Oud Bouquet",price:1500,brand:"Lancome",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-bouquet.png"},
 {id:"la-vie-est-belle",name:"La Vie Est Belle",price:1000,brand:"Lancome",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/la-vie-est-belle.png"},
 {id:"cactus-garden",name:"Cactus Garden",price:1000,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/cactus-garden.png"},
 {id:"imagination",name:"Imagination",price:3500,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/imagination.png"},
 {id:"l-immensite",name:"L\u2019Immensite",price:1500,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/l-immensite.png"},
 {id:"ombre-nomade",name:"Ombre Nomade",price:1500,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/ombre-nomade.png"},
 {id:"pacific-chill",name:"Pacific Chill",price:2000,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/pacific-chill.png"},
 {id:"white",name:"White",price:1000,brand:"Lacoste",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/white.png"},
 {id:"essential",name:"Essential",price:1000,brand:"Lacoste",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/essential.png"},
 {id:"eclair",name:"Eclair",price:1200,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/eclair.png"},
 {id:"khamrah",name:"Khamrah",price:1500,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/khamrah.png"},
 {id:"khamrah-qahwa",name:"Khamrah Qahwa",price:1500,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/khamrah-qahwa.png"},
 {id:"qaed-al-fursan",name:"Qaed Al Fursan",price:1000,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/qaed-al-fursan.png"},
 {id:"bade-al-oud",name:"Bade Al Oud",price:1000,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/bade-al-oud.png"},
 {id:"yara-candy-by-lattafa",name:"Yara Candy by Lattafa",price:1200,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/yara-candy-by-lattafa.png"},
 {id:"santal-33",name:"Santal 33",price:1500,brand:"Le Labo",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/santal-33.png"},
 {id:"bin-shaikh",name:"Bin Shaikh",price:2000,brand:"Ahmed Al Maghribi",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/bin-shaikh.png"},
 {id:"marz",name:"Marz",price:1500,brand:"Ahmed Al Maghribi",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/marz.png"},
 {id:"oud-and-roses",name:"Oud and Roses",price:1500,brand:"Ahmed Al Maghribi",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-and-roses.png"},
 {id:"club-de-nuit-intense-men",name:"Club de Nuit Intense Men",price:2000,brand:"Armaf",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/club-de-nuit-intense-men.png"},
 {id:"odessey-mandarine-elixir",name:"Odessey Mandarine Elixir",price:1200,brand:"Armaf",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/odessey-mandarine-elixir.png"},
 {id:"oud-save-the-queen",name:"Oud Save The Queen",price:1500,brand:"Atkinsons",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-save-the-queen.png"},
 {id:"ajmal-blue",name:"Ajmal Blue",price:1000,brand:"Ajmal",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/ajmal-blue.png"},
 {id:"wisal-dahab",name:"Wisal Dahab",price:1200,brand:"Ajmal",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wisal-dahab.png"},
 {id:"mush-rizali",name:"Mush Rizali",price:1600,brand:"Ajmal",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/mush-rizali.png"},
 {id:"gannymade",name:"Gannymade",price:1500,brand:"Antonio Borris",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gannymade.png"},
 {id:"wanted-forever",name:"Wanted Forever",price:1500,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wanted-forever.png"},
 {id:"chrome",name:"Chrome",price:1000,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/chrome.png"},
 {id:"poure-homme-azzaro",name:"Poure Homme",price:1500,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/poure-homme-azzaro.png"},
 {id:"most-wanted",name:"Most Wanted",price:1500,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/most-wanted.png"},
 {id:"code",name:"Code",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/code.png"},
 {id:"aqua-di-gio",name:"Aqua Di Gio",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aqua-di-gio.png"},
 {id:"my-way",name:"My Way",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/my-way.png"},
 {id:"armani-si",name:"Armani Si",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/armani-si.png"},
 {id:"stronger-with-you",name:"Stronger with you",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/stronger-with-you.png"},
 {id:"aqua-di-gio-profumo",name:"Aqua Di Gio Profumo",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aqua-di-gio-profumo.png"},
 {id:"my-burberry-black",name:"My Burberry Black",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/my-burberry-black.png"},
 {id:"weekend",name:"Weekend",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/weekend.png"},
 {id:"her",name:"Her",price:1500,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/her.png"},
 {id:"body",name:"Body",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/body.png"},
 {id:"hero",name:"Hero",price:1500,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/hero.png"},
 {id:"burberry-london-men",name:"Burberry London Men",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/burberry-london-men.png"},
 {id:"burberry-london-women",name:"Burberry London Women",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/burberry-london-women.png"},
 {id:"mr-burberry",name:"Mr Burberry",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/mr-burberry.png"},
 {id:"thousand-wishes",name:"Thousand Wishes",price:1000,brand:"Bath & Body Work",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/thousand-wishes.png"},
 {id:"frosted-coconut-snowball",name:"Frosted Coconut Snowball",price:1000,brand:"Bath & Body Work",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/frosted-coconut-snowball.png"},
 {id:"japanese-cherry-blossom",name:"Japanese Cherry Blossom",price:1000,brand:"Bath & Body Work",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/japanese-cherry-blossom.png"},
 {id:"aqua-bvlgari",name:"Aqua",price:1000,brand:"Bulgari",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aqua-bvlgari.png"},
 {id:"men-in-black",name:"Men in black",price:1000,brand:"Bulgari",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/men-in-black.png"},
 {id:"wood-essence",name:"Wood Essence",price:1000,brand:"Bulgari",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wood-essence.png"},
 {id:"black-saffron",name:"Black Saffron",price:1500,brand:"Byredo",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/black-saffron.png"},
 {id:"gypsy-water",name:"Gypsy Water",price:1000,brand:"Byredo",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gypsy-water.png"},
 {id:"aventus",name:"Aventus",price:2000,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aventus.png"},
 {id:"silver-mountain",name:"Silver mountain",price:1000,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/silver-mountain.png"},
 {id:"green-irish-tweed",name:"Green irish tweed",price:1500,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/green-irish-tweed.png"},
 {id:"vikings",name:"Vikings",price:1500,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/vikings.png"},
 {id:"royal-oud",name:"Royal oud",price:1500,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/royal-oud.png"},
 {id:"inspired-davidoff",name:"Inspired by Davidoff",price:570,brand:"Davidoff",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Cool Water",price:570}, {name:"Cool Water Intense",price:1000}, {name:"Cool Water Women",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-diesel",name:"Inspired by Diesel",price:600,brand:"Diesel",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Only For The Brave",price:600}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-diptyque-paris",name:"Inspired by Diptyque Paris",price:1500,brand:"Diptyque Paris",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Tam Dao",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-dolce-and-gabbana",name:"Inspired by Dolce & Gabbana",price:1000,brand:"Dolce & Gabbana",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Devotion For Her",price:1000}, {name:"King",price:1000}, {name:"Light Blue",price:1000}, {name:"The One",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-dior-christian-dior",name:"Inspired by Dior (Christian Dior)",price:2000,brand:"Dior (Christian Dior)",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Sauvage",price:2000}, {name:"Poison",price:1000}, {name:"Sauvage Elixir",price:1500}, {name:"Fahrenheit",price:1000}, {name:"Miss",price:1000}, {name:"J'adore",price:1000}, {name:"Oud Isphahan",price:1500}, {name:"Purple Oud",price:2000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-dunhill",name:"Inspired by Dunhill",price:1000,brand:"Dunhill",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Icon Absolute",price:1000}, {name:"Desire Blue",price:1000}, {name:"Desire Red",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-elie-saab",name:"Inspired by Elie Saab",price:1000,brand:"Elie Saab",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Elie Saab Le",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-ferrari",name:"Inspired by Ferrari",price:1000,brand:"Ferrari",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Black",price:1000}, {name:"Red",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-franck-boclet",name:"Inspired by Franck Boclet",price:1500,brand:"Franck Boclet",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Absolute",price:1500}, {name:"Oud",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-montblanc",name:"Inspired by Montblanc",price:1000,brand:"Montblanc",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Legend",price:1000}, {name:"Explore",price:1000}, {name:"Presence",price:1000}, {name:"Starwalker",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-maison-francis-kurkdjian-mfk",name:"Inspired by Maison Francis Kurkdjian (MFK)",price:1800,brand:"Maison Francis Kurkdjian (MFK)",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Baccarat Rouge 540",price:1800}, {name:"Oud Satin Mood",price:1500}, {name:"Gentle Fluidity Gold",price:2000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-mancera",name:"Inspired by Mancera",price:1200,brand:"Mancera",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Rose Vanilla",price:1200}, {name:"Red Tobacco",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-memo-paris",name:"Inspired by Memo Paris",price:2000,brand:"Memo Paris",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"African Leather",price:2000}, {name:"Gentle Fluidity Gold",price:2000}, {name:"Oud Satin Mood",price:1500}, {name:"Baccarat Rouge 540",price:1800}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-montale",name:"Inspired by Montale",price:1000,brand:"Montale",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Intense Cafe",price:1000}, {name:"Arabian Tonka",price:1200}, {name:"Aoud Purple Rose",price:1500}, {name:"Black Aoud",price:1500}, {name:"Roses Musk",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-nautica",name:"Inspired by Nautica",price:650,brand:"Nautica",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Blue",price:650}, {name:"Voyage",price:650}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-parfum-de-marly",name:"Inspired by Parfum De Marly",price:2000,brand:"Parfum De Marly",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Layton",price:2000}, {name:"Althair",price:1500}, {name:"Haltane",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-paco-rabanne",name:"Inspired by Paco Rabanne",price:1000,brand:"Paco Rabanne",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Phantom",price:1000}, {name:"Invictus Aqua",price:1400}, {name:"Invictus",price:1000}, {name:"Lady Million",price:1000}, {name:"Invictus Victory",price:1400}, {name:"One Million Lucky",price:1500}, {name:"One Million Elixir",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-prada",name:"Inspired by Prada",price:1000,brand:"Prada",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"L'Homme",price:1000}, {name:"Paradoxe",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-roja-parfume",name:"Inspired by Roja Parfume",price:1000,brand:"Roja Parfume",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Enigma",price:1000}, {name:"Elysium",price:2500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-rassasi",name:"Inspired by Rassasi",price:1000,brand:"Rassasi",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Hawas",price:1000}, {name:"Hawas Ice",price:1200}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-ralph-lauren",name:"Inspired by Ralph Lauren",price:1000,brand:"Ralph Lauren",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Polo Sports Red",price:1000}, {name:"Polo Sports Black",price:1000}, {name:"Polo Sports Blue",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-stephane-humbert-lucas",name:"Inspired by Stephane Humbert Lucas",price:1500,brand:"Stephane Humbert Lucas",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"God of Fire",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-skinn-by-titan",name:"Inspired by Skinn by Titan",price:1000,brand:"Skinn by Titan",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Raw",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-tom-ford",name:"Inspired by Tom Ford",price:1500,brand:"Tom Ford",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Ombre Leather",price:1500}, {name:"Black Orchid",price:1200}, {name:"Fucking Fabulous",price:1000}, {name:"Lost Cherry",price:1200}, {name:"Noir De Noir",price:1000}, {name:"Noir Extreme",price:1000}, {name:"Oud Vanilla",price:1000}, {name:"Tuscan Leather",price:1200}, {name:"Tobacco Vanilla",price:1500}, {name:"Oud Wood",price:1500}, {name:"Rose D'Amalfi",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-versace",name:"Inspired by Versace",price:1000,brand:"Versace",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Bright Crystal",price:1000}, {name:"Dylan Blue",price:1000}, {name:"Eau de Fraiche",price:1000}, {name:"Eros Flame",price:1000}, {name:"Eros",price:1000}, {name:"Pour Homme",price:1000}, {name:"Purple Dylan Pour Femme",price:1200}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-viktor-and-rolf",name:"Inspired by Viktor & Rolf",price:1000,brand:"Viktor & Rolf",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Flower Bomb",price:1000}, {name:"Spice Bomb Extreme",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-victorias-secret",name:"Inspired by Victoria's Secret",price:1000,brand:"Victoria's Secret",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Bombshell",price:1000}, {name:"Tease Candy",price:1500}, {name:"Pure Seduction",price:1000}, {name:"Very Sexy",price:1500}, {name:"Velvet Petal",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-valentino",name:"Inspired by Valentino",price:1000,brand:"Valentino",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"White Horse",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-wild-stone",name:"Inspired by Wild Stone",price:650,brand:"Wild Stone",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Wild Red",price:650}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-xerjoff",name:"Inspired by Xerjoff",price:1000,brand:"Xerjoff",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Black Opera",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-ysl",name:"Inspired by YSL",price:1000,brand:"YSL",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Y EDP",price:1000}, {name:"Y Le Parfum",price:1200}, {name:"La Nuit De L'Homme",price:1000}, {name:"Libre",price:1000}, {name:"Black Opium",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-chanel",name:"Inspired by Chanel",price:1800,brand:"Chanel",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Bleu de Chanel",price:1800}, {name:"Coco Mademoiselle",price:1600}, {name:"Allure Homme Sport",price:1500}, {name:"Chance",price:1400}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-carolina-herrera",name:"Inspired by Carolina Herrera",price:1200,brand:"Carolina Herrera",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"212 Men",price:1200}, {name:"Good Girl",price:1500}, {name:"Bad Boy",price:1500}, {name:"Very Good Girl",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-narciso-rodriguez",name:"Inspired by Narciso Rodriguez",price:1200,brand:"Narciso Rodriguez",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"For Her",price:1200}, {name:"Pure Musc",price:1200}, {name:"Narciso Poudree",price:1300}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-maison-margiela",name:"Inspired by Maison Margiela",price:1500,brand:"Maison Margiela",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"By the Fireplace",price:1500}, {name:"Jazz Club",price:1400}, {name:"Lazy Sunday Morning",price:1300}, {name:"Beach Walk",price:1300}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-by-kilian",name:"Inspired by By Kilian",price:1800,brand:"By Kilian",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Angels' Share",price:1800}, {name:"Black Phantom",price:1800}, {name:"Love, Don't Be Shy",price:1700}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-amouage",name:"Inspired by Amouage",price:1800,brand:"Amouage",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Interlude Man",price:1800}, {name:"Reflection Man",price:1800}, {name:"Guidance",price:2000}, {name:"Epic Man",price:1800}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-nishane",name:"Inspired by Nishane",price:1800,brand:"Nishane",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Hacivat",price:1800}, {name:"Ani",price:1800}, {name:"Wulong Cha",price:1600}, {name:"Hundred Silent Ways",price:1700}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-penhaligons",name:"Inspired by Penhaligon's",price:1600,brand:"Penhaligon's",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Halfeti",price:1600}, {name:"The Tragedy of Lord George",price:1700}, {name:"Empressa",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-calvin-klein",name:"Inspired by Calvin Klein",price:1000,brand:"Calvin Klein",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Eternity",price:1000}, {name:"CK One",price:900}, {name:"Euphoria",price:1100}, {name:"Obsession",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
];

const leoCuratedCategories={
  "best-sellers":{
    label:"Best Sellers",
    title:"10 fragrances everyone loves.",
    ids:["aventus","le-male-elixir","khamrah","santal-33","imagination","oud-for-greatness","black-saffron","stronger-with-you","la-vie-est-belle","most-wanted"]
  },
  "mens":{
    label:"Mens",
    title:"10 bold signatures made for him.",
    ids:["gentleman","one-man-show","terre-de-hermes","club-de-nuit-intense-men","aqua-di-gio","hero","men-in-black","silver-mountain","green-irish-tweed","mr-burberry"]
  },
  "womens":{
    label:"Womens",
    title:"10 elegant signatures made for her.",
    ids:["guilty","bamboo","gorgeous-jasmine","flora-orchid","peony-and-blush-suede","divine-for-her","oud-bouquet","my-way","armani-si","japanese-cherry-blossom"]
  },
  "celebrity":{
    label:"Celebrity",
    title:"10 iconic, star-inspired choices.",
    ids:["inspired-tom-ford","inspired-dior-christian-dior","inspired-chanel","inspired-ysl","inspired-parfum-de-marly","inspired-by-kilian","inspired-amouage","inspired-nishane","inspired-roja-parfume","inspired-stephane-humbert-lucas"]
  }
};

// Keep the four curated collections mutually exclusive by design.
(()=>{
 const seen=new Set();
 Object.entries(leoCuratedCategories).forEach(([key,cat])=>{
   if(cat.ids.length!==10) console.warn(`[LEO] ${key} should contain exactly 10 fragrances.`);
   cat.ids.forEach(id=>{
     if(seen.has(id)) console.warn(`[LEO] Duplicate curated fragrance: ${id}`);
     seen.add(id);
   });
 });
})();

const featuredProducts = [...products.slice(0,20), ...products.filter(p=>p.brandOnly)];

function bottleHTML(p){
  return p.photo
    ? `<img class="product-photo" src="${p.photo}" alt="${p.name}" onerror="tryPhotoFormats(this)">
       <div class="mini-bottle" style="background:${p.shade};display:none"></div><div class="photo-shine"></div>`
    : `<div class="mini-bottle" style="background:${p.shade}"></div><div class="photo-shine"></div>`;
}
function productCardHTML(p){
 const brandOnly=!!p.brandOnly;
 const displayName=brandOnly?`Inspired by ${p.brand}`:p.name;
 const startingPrice=brandOnly?Math.min(...p.variants.map(v=>v.price)):p.price;
 return `<article class="product" data-product-id="${p.id}">
   <a class="product-click" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View ${displayName}">
    <div class="product-image">${bottleHTML(p)}</div>
    <div class="product-info">
      <div class="product-brand">${brandOnly?`Inspired by ${p.brand}`:`Inspired from ${p.brand}`}</div>
      <h3>${displayName}</h3>
      <p>${brandOnly?'Multiple scent options · Choose on product page':'Luxury inspired fragrance'}</p>
      <div class="row product-meta-row">
        <label class="size-picker"><span>Size</span><select class="size-select" aria-label="Choose size for ${displayName}">
          <option value="50">50 ML</option><option value="100" selected>100 ML</option><option value="150">150 ML</option><option value="250">250 ML</option>
        </select></label>
        <span class="price" data-base-price="${startingPrice}">${brandOnly?'From ':''}${money(startingPrice)}</span>
      </div>
    </div>
   </a>
   <div class="product-actions"><button class="small-btn" data-action="cart">Add to Cart</button><button class="small-btn buy" data-action="buy">Buy Now</button></div>
 </article>`;
}
function bindProductButtons(root,list){
 root.querySelectorAll('.product').forEach((el,i)=>{
   const p=list[i];
   const select=el.querySelector('.size-select');
   const priceEl=el.querySelector('.price');
   const getSelected=()=>{
     const size=Number(select?.value||100);
     const multiplier=size===50?.5:size===100?1:size===150?1.5:2.5;
     if(p.brandOnly){
       const variant=p.variants[0];
       return {...p,name:`${p.name} — ${variant.name}`,notes:variant.name,size,price:Math.round(variant.price*multiplier),selectedVariant:variant.name};
     }
     return {...p,size,price:Math.round(p.price*multiplier)};
   };
   const updatePrice=()=>{if(priceEl)priceEl.textContent=(p.brandOnly?'From ':'')+money(getSelected().price)};
   select?.addEventListener('change',e=>{e.preventDefault();e.stopPropagation();updatePrice()});
   el.querySelector('[data-action="cart"]').onclick=e=>{e.preventDefault();e.stopPropagation();addToCart(getSelected())};
   el.querySelector('[data-action="buy"]').onclick=e=>{e.preventDefault();e.stopPropagation();buyNow(getSelected())};
   el.querySelector('.product-click')?.addEventListener('click',()=>{
     if(select){sessionStorage.setItem('leo_selected_size_'+p.id,select.value)}
   });
 });
}
function setupLeoCategoryDiscovery(){
 const cards=document.querySelectorAll('.leo-category-card[data-category]');
 if(!cards.length)return;
 cards.forEach(card=>{
   card.addEventListener('click',()=>{
     // Category collections intentionally open on a separate page.
     // Preventing in-page rendering keeps the original product page/collection untouched.
   });
 });
}

function renderProducts(){
 const grid=document.getElementById('productGrid'); if(!grid)return;
 grid.innerHTML=featuredProducts.map(productCardHTML).join('');
 bindProductButtons(grid,featuredProducts);
 // Product cards must be immediately visible. The collection itself is intentionally
 // not hidden behind the page reveal animation, so all 60 cards render reliably.
 grid.querySelectorAll('.product').forEach(el=>el.classList.add('visible'));
 enableProductMotion();
}
function enableProductMotion(){
 if(window.matchMedia('(hover:none)').matches)return;
 document.querySelectorAll('.product').forEach(card=>{if(card.dataset.motionReady)return;card.dataset.motionReady='1';const media=card.querySelector('.product-image'),photo=card.querySelector('.product-photo');if(!media)return;
 card.addEventListener('pointermove',e=>{const r=media.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)),ry=(x-.5)*14,rx=(.5-y)*12;card.style.setProperty('--mx',(x*100)+'%');card.style.setProperty('--my',(y*100)+'%');media.style.transform=`rotateX(${rx*.18}deg) rotateY(${ry*.18}deg)`;if(photo)photo.style.transform=`translate3d(${(x-.5)*14}px,${(y-.5)*12}px,30px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.035)`;});
 card.addEventListener('pointerleave',()=>{media.style.transform='';if(photo)photo.style.transform='';card.style.setProperty('--mx','50%');card.style.setProperty('--my','50%');});});
}
function setupSearch(){
 const bar=document.getElementById('navSearch'),input=document.getElementById('searchInput'),btn=document.getElementById('searchBtn'),close=document.getElementById('closeSearch');
 if(!bar||!input||!btn)return;
 btn.type='button';
 const filterProducts=()=>{
   const q=input.value.trim().toLowerCase();
   const grid=document.getElementById('productGrid');
   if(!grid)return;
   const list=q ? products.filter(p=>(p.name+' '+p.brand+' '+p.notes+' '+(p.variants||[]).map(v=>v.name).join(' ')).toLowerCase().includes(q)) : featuredProducts;
   grid.innerHTML=list.length ? list.map(productCardHTML).join('') : '<div class="search-empty"><strong>No fragrance found.</strong><span>Try another name or brand.</span></div>';
   if(list.length){bindProductButtons(grid,list);enableProductMotion();}
   grid.querySelectorAll('.product').forEach(el=>el.classList.add('visible'));
 };
 const openSearch=()=>{bar.classList.add('show');requestAnimationFrame(()=>{try{input.focus({preventScroll:true})}catch(_){input.focus()}})};
 btn.onclick=e=>{e.preventDefault();e.stopPropagation();openSearch()};
 input.addEventListener('input',filterProducts);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();filterProducts();document.getElementById('collection')?.scrollIntoView({behavior:'smooth',block:'start'})}});
 if(close)close.onclick=e=>{e.preventDefault();input.value='';bar.classList.remove('show');filterProducts()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('show')){bar.classList.remove('show');input.value='';filterProducts()}});
}
document.addEventListener('DOMContentLoaded',()=>{renderProducts();setupSearch();setupLeoCategoryDiscovery()});

/* LEO AURELIA interaction layer */
document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.querySelector('.navbar');
  const progress=document.getElementById('scrollProgress');
  const updateScroll=()=>{
    const y=window.scrollY||0;
    nav?.classList.toggle('scrolled',y>18);
    if(progress){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${max>0?y/max:0})`;}
  };
  updateScroll(); window.addEventListener('scroll',updateScroll,{passive:true});

  const art=document.querySelector('.hero-art');
  if(art && matchMedia('(hover:hover)').matches){
    window.addEventListener('pointermove',e=>{
      const r=art.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight)return;
      const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      art.style.setProperty('--px',(x*12).toFixed(2)+'px');
      art.style.setProperty('--py',(y*8).toFixed(2)+'px');
      const bottle=art.querySelector('.reference-bottle');
      if(bottle)bottle.style.marginLeft=`${(x*10).toFixed(1)}px`;
    },{passive:true});
  }

  document.querySelectorAll('.nav-links a,.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{
    const href=a.getAttribute('href');
    if(href?.startsWith('#')){
      const el=document.querySelector(href); if(el){setTimeout(()=>el.classList.add('section-flash'),120);setTimeout(()=>el.classList.remove('section-flash'),1100);}
    }
  }));
});

;(()=>{function LEOInPlaceSearch(){const b=document.getElementById("searchBtn"),bar=document.getElementById("navSearch"),i=document.getElementById("searchInput");if(!b||!bar||!i||b.dataset.leoSearchFixed)return;b.dataset.leoSearchFixed="1";b.type="button";b.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();bar.classList.add("show");requestAnimationFrame(()=>{try{i.focus({preventScroll:true})}catch(_){i.focus()}})},true)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",LEOInPlaceSearch,{once:true});else LEOInPlaceSearch()})();


/* LEO hero video: keep playback smooth and resilient across browsers. */
document.addEventListener('DOMContentLoaded',()=>{
  const video=document.querySelector('.hero-video');
  if(video){
    video.muted=true;
    video.defaultMuted=true;
    video.playsInline=true;
    const play=()=>{const p=video.play(); if(p&&typeof p.catch==='function')p.catch(()=>{});};
    video.addEventListener('canplay',play,{once:true});
    video.addEventListener('loadeddata',play,{once:true});
    video.addEventListener('pause',()=>{ if(!document.hidden) play(); });
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)play();});
    play();
  }
});

/* Always-on, lightweight golden starfall overlay. It sits above the video and below the logo. */
document.addEventListener('DOMContentLoaded',()=>{
  const canvas=document.getElementById('heroStarfall');
  const host=document.querySelector('.hero-video-inner');
  if(!canvas||!host)return;
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return;
  let dpr=1,w=1,h=1,particles=[],raf=0,last=performance.now();
  const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const makeParticle=(initial=false)=>({
    x:Math.random()*w,
    y:initial?Math.random()*h:-Math.random()*h*.25,
    speed:(18+Math.random()*42)*(w<520?.82:1),
    length:8+Math.random()*24,
    size:.65+Math.random()*1.65,
    alpha:.35+Math.random()*.65,
    twinkle:Math.random()*Math.PI*2,
    drift:(Math.random()-.5)*5
  });
  const resize=()=>{
    const r=host.getBoundingClientRect();
    dpr=Math.min(window.devicePixelRatio||1,2);
    w=Math.max(1,Math.floor(r.width)); h=Math.max(1,Math.floor(r.height));
    canvas.width=Math.floor(w*dpr); canvas.height=Math.floor(h*dpr);
    canvas.style.width=w+'px'; canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.max(34,Math.min(78,Math.floor((w*h)/10500)));
    particles=Array.from({length:count},()=>makeParticle(true));
  };
  const draw=(now)=>{
    const dt=Math.min(34,now-last)/1000; last=now;
    ctx.clearRect(0,0,w,h);
    for(const p of particles){
      p.y+=p.speed*dt; p.x+=p.drift*dt; p.twinkle+=dt*3.2;
      if(p.y>h+30||p.x<-40||p.x>w+40){Object.assign(p,makeParticle(false));}
      const pulse=.72+.28*Math.sin(p.twinkle);
      const a=p.alpha*pulse;
      const grad=ctx.createLinearGradient(p.x,p.y-p.length,p.x,p.y);
      grad.addColorStop(0,'rgba(255,196,65,0)');
      grad.addColorStop(.45,`rgba(255,213,105,${a*.38})`);
      grad.addColorStop(1,`rgba(255,235,165,${a})`);
      ctx.strokeStyle=grad;
      ctx.lineWidth=Math.max(.55,p.size*.7);
      ctx.beginPath(); ctx.moveTo(p.x,p.y-p.length); ctx.lineTo(p.x+p.drift*.08,p.y); ctx.stroke();
      ctx.fillStyle=`rgba(255,224,135,${Math.min(1,a+.12)})`;
      ctx.shadowColor='rgba(255,196,65,.85)'; ctx.shadowBlur=5+p.size*2;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
      ctx.shadowBlur=0;
    }
    if(!reduced)raf=requestAnimationFrame(draw);
  };
  const start=()=>{cancelAnimationFrame(raf); last=performance.now(); resize(); if(reduced){draw(performance.now());}else{raf=requestAnimationFrame(draw);}};
  const ro=window.ResizeObserver?new ResizeObserver(resize):null;
  ro?.observe(host);
  window.addEventListener('resize',resize,{passive:true});
  start();
});
