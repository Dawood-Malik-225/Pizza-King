export const RESTAURANT_INFO = {
  name: 'Pizza King',
  tagline: 'Fast Food & More',
  address: '123 Main Street, New York, NY 10001, United States',
  phone: '+1 (555) 123-4567',
  email: 'info@pizzaking.com'
};

export const MENU_CATEGORIES = ['All', 'Pizza', 'Burgers', 'Fries & Sides', 'Cold Drinks', 'Desserts'];

export const OPENING_HOURS = {
  monday: { open: '10:00 AM', close: '11:00 PM' },
  tuesday: { open: '10:00 AM', close: '11:00 PM' },
  wednesday: { open: '10:00 AM', close: '11:00 PM' },
  thursday: { open: '10:00 AM', close: '11:00 PM' },
  friday: { open: '10:00 AM', close: '12:00 AM' },
  saturday: { open: '10:00 AM', close: '12:00 AM' },
  sunday: { open: '11:00 AM', close: '10:00 PM' }
};

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  twitter: 'https://twitter.com'
};

export const FEATURED_MENU_ITEMS = [
  { id: 1, name: 'Pepperoni Pizza', description: 'Classic pepperoni with mozzarella cheese and tomato sauce', price: 12.99, category: 'Pizza', isVegetarian: false, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', isAvailable: true },
  { id: 2, name: 'Classic Cheeseburger', description: 'Beef patty with cheddar, lettuce, tomato, and onion', price: 8.99, category: 'Burgers', isVegetarian: false, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', isAvailable: true },
  { id: 3, name: 'Chocolate Brownie', description: 'Rich chocolate brownie with vanilla ice cream', price: 5.99, category: 'Desserts', isVegetarian: true, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80', isAvailable: true }
];

export const TESTIMONIALS = [
  { id: 1, name: 'John Smith', text: 'Best pizza in town! The crust is perfect and the toppings are always fresh. Love this place!', rating: 5 },
  { id: 2, name: 'Sarah Johnson', text: 'Quick service and amazing food. My go-to spot for fast food cravings!', rating: 5 },
  { id: 3, name: 'Mike Chen', text: 'The burgers are incredible! Generous portions and great prices.', rating: 5 }
];

export const TIME_SLOTS = ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'];

export const GUEST_COUNTS = Array.from({ length: 10 }, (_, i) => i + 1);

export const DEALS = [
  { id: 1, title: 'Family Deal', description: '2 Large Pizzas + 1 Garlic Bread + 2L Drink', originalPrice: 45.99, dealPrice: 29.99, badge: 'SAVE 35%', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80' },
  { id: 2, title: 'Burger Combo', description: '2 Burgers + 2 Fries + 2 Shakes', originalPrice: 28.99, dealPrice: 19.99, badge: 'SAVE 30%', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80' },
  { id: 3, title: 'Party Pack', description: '4 Pizzas + 4 Drinks + Wings + Garlic Bread', originalPrice: 75.99, dealPrice: 49.99, badge: 'BESTSELLER', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80' }
];

export const ALL_MENU_ITEMS = [
  // Pizza - 10 items
  { id: 1, name: 'Pepperoni Pizza', description: 'Classic pepperoni with mozzarella cheese and tomato sauce', price: 12.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', isAvailable: true },
  { id: 2, name: 'Margherita Pizza', description: 'Fresh mozzarella, tomatoes, and basil', price: 10.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80', isAvailable: true },
  { id: 3, name: 'BBQ Chicken Pizza', description: 'Grilled chicken with BBQ sauce and red onions', price: 14.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80', isAvailable: true },
  { id: 4, name: 'Veggie Supreme Pizza', description: 'Bell peppers, mushrooms, onions, olives, tomatoes', price: 13.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&q=80', isAvailable: true },
  { id: 5, name: 'Meat Lovers Pizza', description: 'Pepperoni, sausage, bacon, and ham', price: 15.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&q=80', isAvailable: true },
  { id: 6, name: 'Hawaiian Pizza', description: 'Ham, pineapple, and mozzarella cheese', price: 13.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80', isAvailable: true },
  { id: 7, name: 'Four Cheese Pizza', description: 'Mozzarella, parmesan, gorgonzola, ricotta', price: 14.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&q=80', isAvailable: true },
  { id: 8, name: 'Buffalo Chicken Pizza', description: 'Spicy buffalo chicken with blue cheese', price: 14.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', isAvailable: true },
  { id: 9, name: 'Mushroom Pizza', description: 'Creamy mushrooms and fresh spinach', price: 12.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80', isAvailable: true },
  { id: 10, name: 'Supreme Pizza', description: 'Pepperoni, sausage, peppers, onions, olives', price: 15.99, category: 'Pizza', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&q=80', isAvailable: true },

  // Burgers - 10 items
  { id: 11, name: 'Classic Cheeseburger', description: 'Beef patty with cheddar, lettuce, tomato', price: 8.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', isAvailable: true },
  { id: 12, name: 'Double Patty Burger', description: 'Two beef patties with cheese and sauce', price: 12.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&q=80', isAvailable: true },
  { id: 13, name: 'Bacon BBQ Burger', description: 'Crispy bacon, BBQ sauce, onion rings', price: 11.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80', isAvailable: true },
  { id: 14, name: 'Mushroom Swiss Burger', description: 'Sauteed mushrooms and Swiss cheese', price: 10.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', isAvailable: true },
  { id: 15, name: 'Veggie Burger', description: 'Plant-based patty with avocado', price: 9.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&q=80', isAvailable: true },
  { id: 16, name: 'Spicy Jalapeno Burger', description: 'Jalapenos, pepper jack cheese, chipotle', price: 10.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80', isAvailable: true },
  { id: 17, name: 'Bacon Cheeseburger', description: 'Crispy bacon, American cheese, ketchup', price: 9.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', isAvailable: true },
  { id: 18, name: 'Turkey Burger', description: 'Ground turkey patty with lettuce', price: 9.49, category: 'Burgers', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&q=80', isAvailable: true },
  { id: 19, name: 'Blue Cheese Burger', description: 'Crumpled blue cheese and onions', price: 11.49, category: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80', isAvailable: true },
  { id: 20, name: 'Loaded Burger', description: 'Bacon, eggs, cheese, all fixings', price: 13.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', isAvailable: true },

  // Fries & Sides - 10 items
  { id: 21, name: 'Classic French Fries', description: 'Golden crispy fries with sea salt', price: 3.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&q=80', isAvailable: true },
  { id: 22, name: 'Loaded Cheese Fries', description: 'Fries with cheese, bacon, sour cream', price: 5.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', isAvailable: true },
  { id: 23, name: 'Crispy Onion Rings', description: 'Crispy battered onion rings', price: 4.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&q=80', isAvailable: true },
  { id: 24, name: 'Mozzarella Sticks', description: '6 crispy mozzarella with marinara', price: 6.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80', isAvailable: true },
  { id: 25, name: 'Chicken Wings', description: '8 crispy wings with sauce', price: 9.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500&q=80', isAvailable: true },
  { id: 26, name: 'Chicken Nuggets', description: '10 crispy nuggets with honey mustard', price: 6.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', isAvailable: true },
  { id: 27, name: 'Sweet Potato Fries', description: 'Crispy sweet potato with chipotle', price: 4.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&q=80', isAvailable: true },
  { id: 28, name: 'Jalapeno Poppers', description: '6 spicy jalapeno with cream cheese', price: 6.49, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80', isAvailable: true },
  { id: 29, name: 'Garlic Bread', description: 'Crispy bread with garlic butter', price: 3.49, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80', isAvailable: true },
  { id: 30, name: 'Coleslaw', description: 'Creamy homemade coleslaw', price: 2.99, category: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', isAvailable: true },

  // Cold Drinks - 10 items
  { id: 31, name: 'Coca-Cola', description: 'Ice cold classic Coca-Cola', price: 2.49, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?w=500&q=80', isAvailable: true },
  { id: 32, name: 'Pepsi', description: 'Refreshing ice cold Pepsi', price: 2.49, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80', isAvailable: true },
  { id: 33, name: 'Fresh Lemonade', description: 'Fresh squeezed lemonade', price: 3.49, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=500&q=80', isAvailable: true },
  { id: 34, name: 'Iced Tea', description: 'Fresh brewed iced tea', price: 2.99, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500&q=80', isAvailable: true },
  { id: 35, name: 'Mango Smoothie', description: 'Fresh mango smoothie with cream', price: 4.99, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500&q=80', isAvailable: true },
  { id: 36, name: 'Strawberry Shake', description: 'Creamy strawberry milkshake', price: 5.49, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=500&q=80', isAvailable: true },
  { id: 37, name: 'Chocolate Shake', description: 'Rich chocolate milkshake', price: 5.49, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=500&q=80', isAvailable: true },
  { id: 38, name: 'Vanilla Shake', description: 'Classic vanilla milkshake', price: 5.49, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&q=80', isAvailable: true },
  { id: 39, name: 'Orange Juice', description: 'Fresh squeezed orange juice', price: 3.99, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500&q=80', isAvailable: true },
  { id: 40, name: 'Cold Coffee', description: 'Iced coffee with cream', price: 4.49, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&q=80', isAvailable: true },

  // Desserts - 10 items
  { id: 41, name: 'Chocolate Brownie', description: 'Rich chocolate brownie with ice cream', price: 5.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80', isAvailable: true },
  { id: 42, name: 'Chocolate Cake', description: 'Layers of chocolate cake with frosting', price: 6.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80', isAvailable: true },
  { id: 43, name: 'Cheesecake', description: 'New York style with berry topping', price: 7.49, category: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80', isAvailable: true },
  { id: 44, name: 'Apple Pie', description: 'Warm apple pie with cinnamon', price: 5.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80', isAvailable: true },
  { id: 45, name: 'Ice Cream Sundae', description: 'Vanilla with hot fudge and cream', price: 5.49, category: 'Desserts', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&q=80', isAvailable: true },
  { id: 46, name: 'Fresh Donuts', description: '3 freshly baked donuts with glaze', price: 4.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80', isAvailable: true },
  { id: 47, name: 'Cookie Platter', description: 'Fresh baked cookies with chips', price: 4.49, category: 'Desserts', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80', isAvailable: true },
  { id: 48, name: 'Tiramisu', description: 'Classic Italian with espresso', price: 7.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80', isAvailable: true },
  { id: 49, name: 'Fruit Bowl', description: 'Fresh seasonal fruits with honey', price: 4.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&q=80', isAvailable: true },
  { id: 50, name: 'Molten Lava Cake', description: 'Warm chocolate cake with molten center', price: 8.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80', isAvailable: true }
];

export const GALLERY_IMAGES = [
  { id: 1, src: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=90', title: 'Fresh Pizza', category: 'Food' },
  { id: 2, src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=90', title: 'BBQ Pizza', category: 'Food' },
  { id: 3, src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=90', title: 'Juicy Burger', category: 'Food' },
  { id: 4, src: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=90', title: 'Bacon Burger', category: 'Food' },
  { id: 5, src: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=800&q=90', title: 'Cold Drinks', category: 'Drinks' },
  { id: 6, src: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=90', title: 'Milkshakes', category: 'Drinks' },
  { id: 7, src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=90', title: 'Chocolate Brownie', category: 'Desserts' },
  { id: 8, src: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=90', title: 'Chocolate Cake', category: 'Desserts' },
  { id: 9, src: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&q=90', title: 'Crispy Fries', category: 'Sides' },
  { id: 10, src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=90', title: 'Chicken Wings', category: 'Sides' },
  { id: 11, src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=90', title: 'Chef at Work', category: 'Kitchen' },
  { id: 12, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=90', title: 'Restaurant', category: 'Interior' },
  { id: 13, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=90', title: 'Fine Dining', category: 'Interior' },
  { id: 14, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=90', title: 'Wine Selection', category: 'Drinks' },
  { id: 15, src: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=90', title: 'Fresh Donuts', category: 'Desserts' },
  { id: 16, src: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=90', title: 'Pepperoni Pizza', category: 'Food' }
];
