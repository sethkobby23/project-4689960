export default function BundlesDeals() {
  const bundles = [
    {
      id: 1,
      title: 'Puppy Starter Pack',
      description: 'Everything your new puppy needs to play and grow',
      items: ['3 Soft Toys', '2 Teething Rings', '1 Training Ball'],
      price: 44.99,
      originalPrice: 69.99,
      savings: 36,
      image: 'https://readdy.ai/api/search-image?query=collection-of-puppy-toys-starter-pack-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style-bright&width=600&height=600&seq=bundle-001&orientation=squarish',
      color: 'from-pink-400 to-pink-600'
    },
    {
      id: 2,
      title: 'Power Chewer Bundle',
      description: 'Indestructible toys for aggressive chewers',
      items: ['2 Tough Bones', '1 Rubber Ball', '1 Rope Toy'],
      price: 54.99,
      originalPrice: 84.99,
      savings: 35,
      image: 'https://readdy.ai/api/search-image?query=collection-of-durable-tough-chewer-dog-toys-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=600&height=600&seq=bundle-002&orientation=squarish',
      color: 'from-red-400 to-red-600'
    },
    {
      id: 3,
      title: 'Interactive Play Set',
      description: 'Keep your dog mentally stimulated all day',
      items: ['2 Puzzle Toys', '1 Treat Ball', '1 Snuffle Mat'],
      price: 64.99,
      originalPrice: 99.99,
      savings: 35,
      image: 'https://readdy.ai/api/search-image?query=collection-of-interactive-puzzle-dog-toys-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style&width=600&height=600&seq=bundle-003&orientation=squarish',
      color: 'from-blue-400 to-blue-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            Bundles &amp; Deals
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Save big with our curated toy bundles - perfect for every type of pup
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-product-shop>
          {bundles.map((bundle) => (
            <div
              key={bundle.id}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-80 w-full overflow-hidden">
                <img
                  src={bundle.image}
                  alt={bundle.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${bundle.color} opacity-20`}></div>
                <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  Save {bundle.savings}%
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                  {bundle.title}
                </h3>
                <p className="text-gray-600 mb-4">{bundle.description}</p>
                <div className="mb-4">
                  <div className="text-sm font-semibold text-gray-700 mb-2">Includes:</div>
                  <ul className="space-y-1">
                    {bundle.items.map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                        <i className="ri-checkbox-circle-fill text-green-500"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-bold text-orange-500">${bundle.price}</span>
                  <span className="text-lg text-gray-400 line-through">${bundle.originalPrice}</span>
                </div>
                <button className="w-full py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-colors whitespace-nowrap cursor-pointer">
                  Add Bundle to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Limited Time Offer Banner */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl">
          <div className="flex items-center justify-center gap-2 mb-4">
            <i className="ri-time-line text-3xl"></i>
            <span className="text-xl font-bold">Limited Time Offer</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            Buy 2 Bundles, Get 15% Off Your Entire Order!
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Use code: BUNDLE15 at checkout. Offer ends soon!
          </p>
          <button className="px-8 py-4 bg-white text-orange-500 font-semibold rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer">
            Shop Bundles Now
          </button>
        </div>
      </div>
    </section>
  );
}
