export default function ShopByCategory() {
  const categories = [
    {
      name: 'Squeaky Toys',
      icon: 'ri-music-2-line',
      image: 'https://readdy.ai/api/search-image?query=durable-rubber-dog-chew-toy-on-clean-white-background-product-photography-minimal-studio-lighting-professional-ecommerce-style-bright-simple-backdrop&width=400&height=400&seq=cat-001&orientation=squarish',
      count: '45 products',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      name: 'Puzzle Toys',
      icon: 'ri-puzzle-line',
      image: 'https://readdy.ai/api/search-image?query=interactive-puzzle-dog-toy-treat-dispenser-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style-simple&width=400&height=400&seq=cat-002&orientation=squarish',
      count: '32 products',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      name: 'Rope & Tug',
      icon: 'ri-links-line',
      image: 'https://readdy.ai/api/search-image?query=soft-plush-stuffed-dog-toy-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style-bright-simple&width=400&height=400&seq=cat-003&orientation=squarish',
      count: '28 products',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      name: 'Plush Toys',
      icon: 'ri-bear-smile-line',
      image: 'https://readdy.ai/api/search-image?query=outdoor-fetch-ball-dog-toy-on-white-background-product-photography-minimal-clean-studio-lighting-professional-ecommerce-style-bright-simple&width=400&height=400&seq=cat-004&orientation=squarish',
      count: '38 products',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    }
  ];

  return (
    <section id="shop" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600">
            Find the perfect toy for your dog's personality and play style
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-product-shop>
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="aspect-w-16 aspect-h-10 mb-4">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-40 object-cover object-top rounded-t-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center mr-3`}>
                    <i className={`${category.icon} ${category.iconColor} text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.count}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
