
import { Product } from '../models/product';

export const products: Product[] = [

  {
    id: 101,
    name: 'Ceramic Plant Pot',
    category: 'Pots',
    price: 299,
    image: 'assets/ceramic_pot.avif',
    stock: 25,
    description: 'Beautiful ceramic pot for indoor and outdoor plants.'
  },
  
  {
    id: 102,
    name: 'Watering Can',
    category: 'Tools',
    price: 199,
    image: 'assets/watering-can.jpg',
    stock: 15,
    description: 'Easy to use watering can'
  },

  {
    id: 103,
    name: 'Garden Gloves',
    category: 'Accessories',
    price: 149,
    image: 'assets/Gloves.avif',
    stock: 30,
    description: 'Comfortable gardening gloves'
  },

  {
    id: 104,
    name: 'Pruning Shears',
    category: 'Tools',
    price: 249,
    image: 'assets/Pruning Shears.avif',
    stock: 20,
    description: 'Useful tool for trimming plants'
  },

  {
    id: 105,
    name: 'Hanging Planter',
    category: 'Pots',
    price: 399,
    image: 'assets/Hanging Planter.avif',
    stock: 12,
    description: 'Decorative hanging planter'
  },

  {
    id: 106,
    name: 'Garden Spray Bottle',
    category: 'Accessories',
    price: 129,
    image: 'assets/Garden Spray Bottle.avif',
    stock: 35,
    description: 'Spray bottle for watering plants'
  }

];
