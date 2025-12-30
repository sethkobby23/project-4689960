export default function FeaturedCollections() {
  const products = [
    {
      id: 1,
      name: 'Squeaky Bone Deluxe',
      price: '$24.99',
      oldPrice: '$29.99',
      rating: 4,
      reviews: 156,
      image: 'https://public.readdy.ai/ai/img_res/8b81c07d4d41c935e155911bff94b706.jpg'
    },
    {
      id: 2,
      name: 'Interactive Puzzle Ball',
      price: '$18.99',
      oldPrice: '$22.99',
      rating: 4,
      reviews: 203,
      image: 'https://readdy.ai/api/search-image?query=colorful-interactive-dog-puzzle-toy-treat-dispenser-on-clean-white-surface-modern-product-photography-bright-lighting-simple-minimal-background-professional-ecommerce-style&width=800&height=600&seq=feat-001&orientation=landscape'
    },
    {
      id: 3,
      name: 'Rope Tug Champion',
      price: '$15.99',
      oldPrice: '$19.99',
      rating: 4,
      reviews: 89,
      image: 'https://readdy.ai/api/search-image?query=durable-rubber-dog-chew-toy-bone-shape-on-white-background-product-photography-clean-minimal-studio-lighting-professional-ecommerce-style-bright-simple&width=800&height=600&seq=feat-002&orientation=landscape'
    },
    {
      id: 4,
      name: 'Plush Comfort Buddy',
      price: '$21.99',
      oldPrice: '$26.99',
      rating: 4,
      reviews: 124,
      image: 'https://readdy.ai/api/search-image?query=cute-plush-dog-toy-with-squeaker-soft-fabric-on-white-background-product-photography-clean-minimal-studio-bright-lighting-professional-ecommerce-style&width=800&height=600&seq=feat-003&orientation=landscape'
    }
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600">
            Our most popular toys loved by dogs everywhere
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" data-product-shop>
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow group cursor-pointer">
              <div className="aspect-w-1 aspect-h-1 mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover object-top rounded-t-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`${i < product.rating ? 'ri-star-fill' : 'ri-star-line'} text-yellow-400 text-sm`}></i>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">{product.price}</span>
                    <span className="text-sm text-gray-500 line-through">{product.oldPrice}</span>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#shop" className="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer inline-block">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
