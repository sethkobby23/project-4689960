export default function CustomerReviews() {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'Austin, TX',
      rating: 5,
      date: 'March 15, 2024',
      review: 'My German Shepherd absolutely loves the puzzle toys! They keep him entertained for hours and have really helped with his anxiety. The quality is outstanding - these toys have lasted months despite heavy use.',
      product: 'Ultimate Puzzle Feeder',
      avatar: 'https://readdy.ai/api/search-image?query=happy-woman-with-german-shepherd-dog-portrait-bright-natural-lighting-clean-simple-background-professional-photography-warm-friendly-atmosphere&width=200&height=200&seq=avatar-001&orientation=squarish',
      dogImage: 'https://readdy.ai/api/search-image?query=german-shepherd-dog-playing-with-puzzle-toy-happy-energetic-bright-natural-lighting-clean-simple-background-professional-pet-photography&width=400&height=300&seq=review-001&orientation=landscape'
    },
    {
      id: 2,
      name: 'Michael Chen',
      location: 'Seattle, WA',
      rating: 5,
      date: 'March 12, 2024',
      review: 'Finally found toys that can withstand my pit bull\'s chewing! The indestructible chew bone is still going strong after 2 months. Worth every penny. Customer service was also incredibly helpful.',
      product: 'Indestructible Chew Bone',
      avatar: 'https://readdy.ai/api/search-image?query=smiling-asian-man-with-pit-bull-dog-portrait-bright-natural-lighting-clean-simple-background-professional-photography-warm-friendly-atmosphere&width=200&height=200&seq=avatar-002&orientation=squarish',
      dogImage: 'https://readdy.ai/api/search-image?query=pit-bull-dog-chewing-durable-toy-happy-content-bright-natural-lighting-clean-simple-background-professional-pet-photography&width=400&height=300&seq=review-002&orientation=landscape'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      location: 'Miami, FL',
      rating: 5,
      date: 'March 10, 2024',
      review: 'The puppy starter pack was perfect for our new golden retriever puppy! All the toys are soft and safe for teething. She carries the plush duck everywhere. Fast shipping and great packaging too!',
      product: 'Puppy Starter Pack',
      avatar: 'https://readdy.ai/api/search-image?query=happy-woman-with-golden-retriever-puppy-portrait-bright-natural-lighting-clean-simple-background-professional-photography-warm-friendly-atmosphere&width=200&height=200&seq=avatar-003&orientation=squarish',
      dogImage: 'https://readdy.ai/api/search-image?query=golden-retriever-puppy-playing-with-plush-toy-adorable-happy-bright-natural-lighting-clean-simple-background-professional-pet-photography&width=400&height=300&seq=review-003&orientation=landscape'
    },
    {
      id: 4,
      name: 'David Thompson',
      location: 'Denver, CO',
      rating: 5,
      date: 'March 8, 2024',
      review: 'Best dog toys we\'ve ever purchased! Our border collie is extremely smart and gets bored easily, but these interactive toys keep her engaged. The quality is exceptional and they\'re easy to clean.',
      product: 'Interactive Play Set',
      avatar: 'https://readdy.ai/api/search-image?query=smiling-man-with-border-collie-dog-portrait-bright-natural-lighting-clean-simple-background-professional-photography-warm-friendly-atmosphere&width=200&height=200&seq=avatar-004&orientation=squarish',
      dogImage: 'https://readdy.ai/api/search-image?query=border-collie-dog-playing-with-interactive-toy-focused-intelligent-bright-natural-lighting-clean-simple-background-professional-pet-photography&width=400&height=300&seq=review-004&orientation=landscape'
    },
    {
      id: 5,
      name: 'Jessica Martinez',
      location: 'Portland, OR',
      rating: 5,
      date: 'March 5, 2024',
      review: 'Our beagle is obsessed with the treat dispenser ball! It\'s helped slow down his eating and provides great mental stimulation. The toys are well-made and safe. Highly recommend HappyPawsPlay!',
      product: 'Smart Treat Dispenser Ball',
      avatar: 'https://readdy.ai/api/search-image?query=happy-woman-with-beagle-dog-portrait-bright-natural-lighting-clean-simple-background-professional-photography-warm-friendly-atmosphere&width=200&height=200&seq=avatar-005&orientation=squarish',
      dogImage: 'https://readdy.ai/api/search-image?query=beagle-dog-playing-with-treat-ball-excited-happy-bright-natural-lighting-clean-simple-background-professional-pet-photography&width=400&height=300&seq=review-005&orientation=landscape'
    },
    {
      id: 6,
      name: 'Robert Williams',
      location: 'Boston, MA',
      rating: 5,
      date: 'March 2, 2024',
      review: 'Excellent quality and my husky loves them! The rope toys are perfect for tug-of-war and the rubber balls are great for fetch. They\'ve held up amazingly well. Will definitely order again!',
      product: 'Rope Tug Toy Set',
      avatar: 'https://readdy.ai/api/search-image?query=smiling-man-with-husky-dog-portrait-bright-natural-lighting-clean-simple-background-professional-photography-warm-friendly-atmosphere&width=200&height=200&seq=avatar-006&orientation=squarish',
      dogImage: 'https://readdy.ai/api/search-image?query=husky-dog-playing-with-rope-toy-energetic-playful-bright-natural-lighting-clean-simple-background-professional-pet-photography&width=400&height=300&seq=review-006&orientation=landscape'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of happy pet parents who trust HappyPawsPlay
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="ri-star-fill text-yellow-400 text-2xl"></i>
              ))}
            </div>
            <span className="text-xl font-bold text-gray-900">4.9/5</span>
            <span className="text-gray-600">from 12,847 reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-48 w-full">
                <img
                  src={review.dogImage}
                  alt={`${review.name}'s dog`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400 text-lg"></i>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed line-clamp-4">
                  "{review.review}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full overflow-hidden bg-gray-100">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{review.name}</div>
                    <div className="text-sm text-gray-600">{review.location}</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-500">
                  Purchased: <span className="font-medium text-gray-700">{review.product}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#reviews"
            className="inline-block px-8 py-4 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
          >
            Read More Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
