import ProductCard from "./ProductCard";

function FeaturedProducts() {
  
  const products = [
    {
      id: 1,
      title: "Smart Watch",
      price: "$99.99",
      badge: "New",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      id: 2,
      title: "Wireless Headphones",
      price: "$59.99",
      badge: "Sale",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 3,
      title: "DSLR Camera",
      price: "$499.99",
      badge: "Hot",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    },
    {
      id: 4,
      title: "Backpack",
      price: "$39.99",
      badge: "New",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold">
            Featured Products
          </h1>

          <button className="text-purple-600 font-semibold hover:underline">
            View All →
          </button>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
              badge={product.badge}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;