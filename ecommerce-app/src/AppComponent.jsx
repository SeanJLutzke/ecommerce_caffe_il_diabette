// è    Diabetè

import OG_Gemini_frosted_latte from './assets/OG_Gemini_frosted_latte.png';
import GemMocha from './assets/GemMocha.png';
import GPTSignature from './assets/GPTSignature.png';
import SyrupCup from './assets/SyrupCup.png';
import G69Cup from './assets/G69Cup.png';
import FruitPizza from './assets/FruitPizza.png';
import AvocadoToast from './assets/AvocadoToast.png';
import CookieSalad from './assets/CookieSalad.png';
import Ramen from './assets/Ramen.png';
import IcecreamCheeseburger from './assets/IcecreamCheeseburger.png';
import FrostedGrilledCheese from './assets/FrostedGrilledCheese.png';
import FrostedMac from './assets/FrostedMac.png';
import IcecreamSoup from './assets/IcecreamSoup.png';
import TwinkieDog from './assets/TwinkieDog.png';
import PizzaCake from './assets/PizzaCake.png';


const AppComponent = [
    {id: "d1",
        image: OG_Gemini_frosted_latte,
        name: "Latte Il Diabetè",
        price: "$2.00",
        nutrition: "1425 cal 300g sugar",
        description: "Steamed milk with our signature espresso and vanilla bean",
        categories: ["all items", "drinks", "cafe", "dairy", "vegetarian", "gluten-free", "peanut-free", "unethically sourced"],
     },

     {id: "d2",
        image: GemMocha,
        name: "Mocha",
        price: "$3.00",
        nutrition: "700 cal 150g sugar",
        description: "Rich chocolate mocha with our signature espresso and steamed milk",
        categories: ["all items", "drinks", "cafe", "dairy", "vegetarian", "gluten-free", "peanut-free", "unethically sourced"],
     },

     {id: "d3",
        image: GPTSignature,
        name: "Signature Caffè Il Diabetè",
        price: "$1.50",
        nutrition: "1200 cal 300g sugar",
        description: "Our signature espresso",
        categories: ["all items", "drinks", "cafe", "vegetarian", "gluten-free", "peanut-free", "unethically sourced"],
     },

     {id: "d4",
        image: SyrupCup,
        name: "Simple Syrup Cup",
        price: "$0.50",
        nutrition: "580 cal 145g sugar",
        description: "A nice refreshing cup of our simple syrup",
        categories: ["all items", "drinks", "cafe", "vegetarian", "gluten-free", "peanut-free", "ethically sourced"],
     },

     {id: "d5",
        image: G69Cup,
        name: "Caffè Nero",
        price: "$69",
        nutrition: "0 cal 0g sugar",
        description: "A plain cup of coffee",
        categories: ["all items", "drinks", "cafe", "vegetarian", "gluten-free", "peanut-free", "unethically sourced"],
     },

     {id: "e1",
        image: FruitPizza,
        name: "Pizza Cookie",
        price: "$9.00",
        nutrition: "3200 cal 400g sugar",
        description: "An artisanal Pizza made on our world famous Cookie crust.",
        categories: ["all items", "entree", "vegetarian", "peanut-free", "unethically sourced"],
        },

    {id: "e2",
        image: AvocadoToast,
        name: "Avocado Icecream Toast",
        price: "$14.00",
        nutrition: "700 cal 100g sugar",
        description: "Our in house avocado icecream on artisanal bread",
        categories: ["all items", "entree", "peanut-free", "ethically sourced"],
    },

    {id: "e3",
        image: CookieSalad,
        name: "Cookie Caesar Salad",
        price: "$7.50",
        nutrition: "1200 cal 200g sugar",
        description: "Our protein forward cookie caesar salad is a must try for the health conscious.",
        categories: ["all items", "entree", "unethically sourced"],
    },

    {id: "e4",
        image: Ramen,
        name: "Licorice Ramen",
        price: "$6.50",
        nutrition: "850 cal 145g sugar",
        description: "Fresh from Konohagakure, our licorice ramen offers  a unique twist on traditional Japanese cuisine.",
        categories: ["all items", "entree", "gluten-free", "peanut-free", "unethically sourced"],
    },
    
    {id: "e5",
        image: IcecreamCheeseburger,
        name: "Icecream Bacon Fried Cheeseburger",
        price: "$8.00",
        nutrition: "1000 cal 125g sugar",
        description: "Grass fed 80/20 ground beef topped with canadian bacon, american cheese your choice of icecream on a toasted brioche bun.",
        categories: ["all items", "entree","peanut-free", "unethically sourced"],
    },

    {id: "k1",
        image: FrostedGrilledCheese,
        name: "Frosted Grilled Cheese",
        price: "$3.50",
        nutrition: "1300 cal 200g sugar",
        description: "Artisan bread Grilled to perfection with a mix of cheddar and mozzerella cheese, topped with a hefty dollop of our signature frosting",
        categories: ["all items", "12 & under", "entree", "vegetarian", "unethically sourced"],
    },

    {id: "k2",
        image: FrostedMac,
        name: "Frosted Mac and Cheese",
        price: "$3.50",
        nutrition: "1250 cal 150g sugar",
        description: "Macaroni baked in a creamy blend of Cheddar, Colby jack, and mozzerella cheese, with himalayan salt and mustard, topped with real maple syrup and our signature frosting.",
        categories: ["all items", "12 & under", "entree", "vegetarian", "unethically sourced"],
    },

    {id: "k3",
        image: IcecreamSoup,
        name: "Chocolate Icecream Tomato Soup",
        price: "$4.50",
        nutrition: "1100 cal 150g sugar",
        description: "Our Rich and Tangy Tomato Soup with our Signature Chocolate Icecream.",
        categories: ["all items", "12 & under", "entree", "gluten-free", "vegetarian", "unethically sourced"],
    },

    {id: "k4",
        image: TwinkieDog,
        name: "TwinkieDog",
        price: "$3.00", 
        nutrition: "900 cal 145g sugar",
        description: "A classic Twinkie, but it's got that dog in it.",
        categories: ["all items", "12 & under", "entree", "peanut-free", "unethically sourced"],
    },

    {id: "k5",
        image: PizzaCake,
        name: "Strawberry Shortcake Pizza",
        price: "$6.00",
        nutrition: "1800 cal 250g sugar",
        description: "Our delicously fruity Strawberry shortcake pizza is tangy in all the right ways.",
        categories: ["all items", "12 & under", "entree", "vegetarian", "unethically sourced"],
    },

]

export default AppComponent;