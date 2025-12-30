export default function TrustedBenefits() {
  const benefits = [
    {
      icon: 'ri-shield-check-line',
      title: 'Safe & Non-Toxic',
      description: 'All our toys are made from pet-safe materials and undergo rigorous safety testing to ensure your dog\'s wellbeing.',
      color: 'bg-blue-600'
    },
    {
      icon: 'ri-hammer-line',
      title: 'Durable Quality',
      description: 'Built to withstand even the most enthusiastic chewers, our toys are designed for long-lasting fun and entertainment.',
      color: 'bg-blue-600'
    },
    {
      icon: 'ri-truck-line',
      title: 'Fast Shipping',
      description: 'Get your dog\'s new favorite toy delivered quickly with our fast and reliable shipping options nationwide.',
      color: 'bg-blue-600'
    }
  ];

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose HappyPawsPlay?
          </h2>
          <p className="text-lg text-gray-600">
            We're committed to providing the best for your furry friends
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className={`w-16 h-16 ${benefit.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <i className={`${benefit.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
