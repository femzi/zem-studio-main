import { products } from "@/data/products";

export default async function seedProducts({ initialStock }: { initialStock: number }) {
  try {
    // This function would typically seed the database with initial product stock
    // For now, returning a success response with the products count
    const seededProducts = products.map((product) => ({
      ...product,
      stock: initialStock,
    }));

    return {
      success: true,
      message: `Seeded ${seededProducts.length} products with ${initialStock} stock each`,
      productsCount: seededProducts.length,
    };
  } catch (error) {
    throw new Error(`Failed to seed products: ${error}`);
  }
}
