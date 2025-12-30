export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-50 to-purple-50 pt-32 pb-20">
      <div className="absolute inset-0 bg-white/70"></div>
      
      {/* Background Image */}
      <div className="absolute inset-0 opacity-30">
        <img
          src="https://readdy.ai/api/search-image?query=happy-golden-retriever-dog-playing-with-colorful-interactive-toys-in-bright-modern-minimalist-studio-setting-with-soft-pastel-background-professional-product-photography-style-joyful-energetic-atmosphere-clean-simple-backdrop&width=1920&height=1080&seq=hero-bg-001&orientation=landscape"
          alt="Happy dogs playing with toys"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Premium Dog Toys for Happy Pups
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Discover our curated collection of safe, durable, and fun toys that will keep your furry friend entertained for hours. From squeaky toys to puzzle games, we have everything your dog needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#shop"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center whitespace-nowrap cursor-pointer"
            >
              Shop Now
            </a>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors whitespace-nowrap cursor-pointer">
              View Categories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
