import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = [
  {
    name: 'MacBook Pro 14"',
    description: 'Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD',
    price: 1999.99,
    quantity: 25,
    category: 'Electronics'
  },
  {
    name: 'iPhone 15 Pro',
    description: 'Apple iPhone 15 Pro, 256GB, Titanium',
    price: 1199.99,
    quantity: 50,
    category: 'Electronics'
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Wireless noise-canceling headphones',
    price: 399.99,
    quantity: 75,
    category: 'Audio'
  },
  {
    name: 'Nike Air Max 90',
    description: 'Classic running shoes with Air cushioning',
    price: 129.99,
    quantity: 120,
    category: 'Footwear'
  },
  {
    name: 'Herman Miller Aeron',
    description: 'Ergonomic office chair with lumbar support',
    price: 1495.00,
    quantity: 15,
    category: 'Furniture'
  },
  {
    name: 'Samsung 65" QLED TV',
    description: '4K Smart TV with Quantum HDR',
    price: 1299.99,
    quantity: 30,
    category: 'Electronics'
  },
  {
    name: 'Dyson V15 Detect',
    description: 'Cordless vacuum cleaner with laser dust detection',
    price: 749.99,
    quantity: 40,
    category: 'Home'
  },
  {
    name: 'PlayStation 5',
    description: 'Next-generation gaming console',
    price: 499.99,
    quantity: 20,
    category: 'Gaming'
  },
  {
    name: 'Bose SoundBar 900',
    description: 'Premium soundbar with Dolby Atmos',
    price: 899.99,
    quantity: 35,
    category: 'Audio'
  },
  {
    name: 'IKEA MALM Desk',
    description: 'Modern writing desk with pull-out panel',
    price: 299.00,
    quantity: 60,
    category: 'Furniture'
  },
  {
    name: 'Logitech MX Master 3S',
    description: 'Wireless ergonomic mouse with quiet clicks',
    price: 99.99,
    quantity: 200,
    category: 'Electronics'
  },
  {
    name: 'Instant Pot Duo 7-in-1',
    description: 'Electric pressure cooker and slow cooker',
    price: 89.99,
    quantity: 85,
    category: 'Home'
  }
];

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing products
  await prisma.product.deleteMany();
  console.log('🗑️  Cleared existing products');

  // Seed products
  for (const product of products) {
    await prisma.product.create({
      data: product
    });
  }

  console.log(`✅ Seeded ${products.length} products successfully`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seed error:', e);
    await prisma.$disconnect();
    process.exit(1);
  });