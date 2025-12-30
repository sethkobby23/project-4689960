export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-lg text-gray-300 mb-8">
              Get the latest news about new products, special offers, and dog care tips
            </p>
            <form className="max-w-md mx-auto flex gap-4" data-readdy-form id="newsletter">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <h3 className="text-xl font-bold mb-4">HappyPawsPlay</h3>
              <p className="text-gray-300 mb-4">
                Your trusted source for premium dog toys that bring joy and entertainment to your furry friends.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white cursor-pointer">
                  <i className="ri-facebook-fill text-xl"></i>
                </a>
                <a href="#" className="text-gray-300 hover:text-white cursor-pointer">
                  <i className="ri-instagram-line text-xl"></i>
                </a>
                <a href="#" className="text-gray-300 hover:text-white cursor-pointer">
                  <i className="ri-twitter-line text-xl"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#shop" className="text-gray-300 hover:text-white cursor-pointer">All Products</a></li>
                <li><a href="#shop" className="text-gray-300 hover:text-white cursor-pointer">Categories</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white cursor-pointer">About Us</a></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white cursor-pointer">Shipping Info</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white cursor-pointer">Returns</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white cursor-pointer">Size Guide</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white cursor-pointer">FAQ</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <p><i className="ri-phone-line mr-2"></i>(614) 209-9654</p>
                <p><i className="ri-mail-line mr-2"></i>info@happypawsplay.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>© {currentYear} HappyPawsPlay. All rights reserved. | <a href="https://readdy.ai/?origin=logo" className="hover:text-white cursor-pointer">Website Builder</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
