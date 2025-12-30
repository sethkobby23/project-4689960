export default function AboutContact() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About Us */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              About HappyPawsPlay
            </h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              We're a team of passionate dog lovers dedicated to creating the highest quality toys that bring joy, enrichment, and health benefits to dogs everywhere. Founded in 2019, HappyPawsPlay has grown from a small startup to a trusted brand serving over 50,000 happy customers nationwide.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Every toy we design is tested by real dogs and approved by veterinarians. We believe that playtime is essential for your dog's physical health, mental stimulation, and emotional well-being. That's why we're committed to using only safe, non-toxic materials and creating toys that last.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <i className="ri-checkbox-circle-fill text-green-500 text-xl"></i>
                <span className="font-semibold text-gray-900">Vet Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-checkbox-circle-fill text-green-500 text-xl"></i>
                <span className="font-semibold text-gray-900">Eco-Friendly</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-checkbox-circle-fill text-green-500 text-xl"></i>
                <span className="font-semibold text-gray-900">Made with Love</span>
              </div>
            </div>
          </div>
          <div className="relative h-96 w-full rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://readdy.ai/api/search-image?query=happy-diverse-team-of-people-with-multiple-dogs-in-modern-bright-office-workspace-professional-corporate-photography-warm-friendly-atmosphere-clean-contemporary-setting&width=800&height=600&seq=about-001&orientation=landscape"
              alt="HappyPawsPlay Team"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
