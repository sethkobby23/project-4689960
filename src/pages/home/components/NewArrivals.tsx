import { useState } from 'react';

export default function NewArrivals() {
  const [activeTab, setActiveTab] = useState<'new' | 'best'>('new');

  const newProducts = [
    {
      id: 1,
      name: 'Smart Treat Dispenser Ball',
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.8,
      reviews: 234,
      image: 'https://readdy.ai/api/search-image?query=smart-interactive-treat-dispenser-ball-dog-toy-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=500&height=500&seq=prod-001&orientation=squarish',
      badge: 'New',
      badgeColor: 'bg-green-500'
    },
    {
      id: 2,
      name: 'Rope Tug Toy Set',
      price: 18.99,
      rating: 4.9,
      reviews: 567,
      image: 'https://readdy.ai/api/search-image?query=colorful-rope-tug-toy-for-dogs-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style-bright&width=500&height=500&seq=prod-002&orientation=squarish',
      badge: 'New',
      badgeColor: 'bg-green-500'
    },
    {
      id: 3,
      name: 'Squeaky Plush Duck',
      price: 14.99,
      rating: 4.7,
      reviews: 892,
      image: 'https://readdy.ai/api/search-image?query=cute-plush-duck-squeaky-dog-toy-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=500&height=500&seq=prod-003&orientation=squarish',
      badge: 'New',
      badgeColor: 'bg-green-500'
    },
    {
      id: 4,
      name: 'Indestructible Chew Bone',
      price: 22.99,
      rating: 5.0,
      reviews: 1243,
      image: 'https://readdy.ai/api/search-image?query=durable-indestructible-chew-bone-dog-toy-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=500&height=500&seq=prod-004&orientation=squarish',
      badge: 'New',
      badgeColor: 'bg-green-500'
    }
  ];

  const bestProducts = [
    {
      id: 5,
      name: 'Ultimate Puzzle Feeder',
      price: 34.99,
      rating: 4.9,
      reviews: 2847,
      image: 'https://readdy.ai/api/search-image?query=puzzle-feeder-interactive-dog-toy-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=500&height=500&seq=prod-005&orientation=squarish',
      badge: 'Best Seller',
      badgeColor: 'bg-orange-500'
    },
    {
      id: 6,
      name: 'Flying Disc Pro',
      price: 16.99,
      rating: 4.8,
      reviews: 1956,
      image: 'https://readdy.ai/api/search-image?query=flying-disc-frisbee-dog-toy-bright-color-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=500&height=500&seq=prod-006&orientation=squarish',
      badge: 'Best Seller',
      badgeColor: 'bg-orange-500'
    },
    {
      id: 7,
      name: 'Rubber Ball 3-Pack',
      price: 19.99,
      rating: 4.9,
      reviews: 3421,
      image: 'https://readdy.ai/api/search-image?query=three-colorful-rubber-bouncy-balls-dog-toys-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=500&height=500&seq=prod-007&orientation=squarish',
      badge: 'Best Seller',
      badgeColor: 'bg-orange-500'
    },
    {
      id: 8,
      name: 'Dental Chew Stick',
      price: 12.99,
      rating: 4.7,
      reviews: 1678,
      image: 'https://readdy.ai/api/search-image?query=dental-chew-stick-dog-toy-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style-bright&width=500&height=500&seq=prod-008&orientation=squarish',
      badge: 'Best Seller',
      badgeColor: 'bg-orange-500'
    }
  ];

  const products = activeTab === 'new' ? newProducts : bestProducts;

  return (
    <section id="new-arrivals" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            New Arrivals &amp; Best Sellers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Discover what's trending and what dogs love most
          </p>

          {/* Tab Switcher */}
          <div className="inline-flex bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setActiveTab('new')}
              className={`px-8 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'new'
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              New Arrivals
            </button>
            <button
              onClick={() => setActiveTab('best')}
              className={`px-8 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'best'
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Best Sellers
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-product-shop>
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-72 w-full overflow-hidden bg-gray-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <span className={`absolute top-4 left-4 ${product.badgeColor} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                  {product.badge}
                </span>
                <button className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md hover:bg-orange-500 hover:text-white transition-colors cursor-pointer">
                  <i className="ri-heart-line text-xl"></i>
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <i
                      key={i}
                      className={`${
                        i < Math.floor(product.rating) ? 'ri-star-fill' : 'ri-star-line'
                      } text-yellow-400 text-sm`}
                    ></i>
                  ))}
                  <span className="text-sm text-gray-600 ml-1">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-orange-500">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                </div>
                <button className="w-full py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-colors whitespace-nowrap cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#shop"
            className="inline-block px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
