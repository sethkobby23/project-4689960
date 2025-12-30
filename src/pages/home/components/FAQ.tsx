import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Are your toys safe for all dog breeds and sizes?',
      answer: 'Yes! We offer toys specifically designed for different sizes and breeds. Each product page includes size recommendations and safety information. All our toys are made from non-toxic, BPA-free materials that meet or exceed safety standards.'
    },
    {
      question: 'What if my dog destroys the toy quickly?',
      answer: 'We stand behind our products with a 30-day satisfaction guarantee. If your dog destroys a toy within 30 days of purchase, contact our customer service team for a replacement or refund. We also offer a range of indestructible toys specifically designed for power chewers.'
    },
    {
      question: 'How do I choose the right toy for my dog?',
      answer: 'Consider your dog\'s size, age, play style, and chewing habits. Puppies need softer teething toys, while power chewers require ultra-durable options. Interactive toys are great for mental stimulation, and fetch toys are perfect for active dogs. Our product descriptions include detailed recommendations to help you choose.'
    },
    {
      question: 'Do you offer free shipping?',
      answer: 'Yes! We offer free standard shipping on all orders over $35 within the continental United States. Orders typically arrive within 3-5 business days. Expedited shipping options are also available at checkout for faster delivery.'
    },
    {
      question: 'Can I return or exchange a toy if my dog doesn\'t like it?',
      answer: 'Absolutely! We offer a 30-day money-back guarantee on all products. If your dog doesn\'t love their new toy, simply return it in its original condition for a full refund or exchange. Customer satisfaction is our top priority.'
    },
    {
      question: 'Are your toys machine washable?',
      answer: 'Many of our plush and fabric toys are machine washable. Check the individual product page for specific care instructions. Most can be washed on a gentle cycle with cold water and air-dried. Rubber and plastic toys can be easily cleaned with soap and water.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about our dog toys
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-orange-300 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-orange-50 transition-colors"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                  {faq.question}
                </h3>
                <i
                  className={`${
                    openIndex === index ? 'ri-subtract-line' : 'ri-add-line'
                  } text-2xl text-orange-500 flex-shrink-0 transition-transform`}
                ></i>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-orange-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our friendly customer service team is here to help!
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-colors whitespace-nowrap cursor-pointer"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
