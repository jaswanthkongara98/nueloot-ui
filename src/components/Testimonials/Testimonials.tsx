import { FC } from 'react';

const testimonials = [
  {
    name: 'Sarah M.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFFdCEqHekJdqTkXDPtUxVJg5XO-ccFNQVuYGf8q0pO3GmlJaFRix_nU7KRhFwmzKtIxsW_WLHW9DnL841kbXdusnF-aQ3aOqeyFV-RMm-14HD2jVN33iWEWE2Cs_12oj746IrDjYnqEIIcz-BsMYCFTEX5Y8QvebSpYJS355-wOoFxAceZg9PL9smsbAwSthu_23ENeguEU1w6qD__6QAOv8pub373EZdnQUxagpVJ3uAAyxU7qOrcLbyDW5TD8dXgNOtdrPWifxk',
    quote: 'Absolutely love the quality and design of my custom t-shirt! The print is vibrant and the fabric is so comfortable.',
  },
  {
    name: 'David L.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbhzM53x6gQocTJcLuNqOjkTDcW3xY1lxtq2MHBa39diRELZP0g5Xv7r84fFH7sn18vjOUd7lyzIVvvHN5A2dtWOXGASPeBcYgyH5yVCnGqS56DALXO5O3Ab-A3s8U9wAIiXqSQCUSqlTC0cgANWG3uZ77uVwlN5EFJggB2EheLw5OY3u4c8MPAwcIRmfHerCu2WwRwBSKZG2tN3Txne2pcGbF3w65-piCK5AtvIsVe21H4aGivQn8MiVLTLICPAT9T0GEBeulSmp7',
    quote: 'The customization process was so easy and the final product exceeded my expectations. Will definitely order again!',
  },
  {
    name: 'Emily R.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_X3gFkzmN8HP-nV2P1Qrl4Tt6YDAvfRQRvguKeKH8IDMINlrR-S2e5tGVGye4ZDQkgnfMgW_lKm79Ms5A49WQtszqfzf4wEkNUbLkHuylj4r6JNM_Ig7fB_usmoqegS2AzAkoS-1j-ynA9D_nz-mwnDeqDBsCtHSgf2hrRJ1siBNn6GO6MTWHo-sXDVSviI0PgQFobfpvrEFVIGd4B1gT-PPWtCZoltxo-bWzCJ0gc_8q0-Z9q6STFihzrRyCCxeYQESBiiPDM_NQ',
    quote: 'Great customer service and fast delivery. My custom t-shirt turned out perfect and I’ve received so many compliments.',
  },
];

export const Testimonials: FC = () => {
  return (
    <section className="py-20">
      <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">What Our Customers Say</h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {testimonials.map(testimonial => (
          <div key={testimonial.name} className="glass-card rounded-xl p-8 text-center shadow-2xl">
            <img
              alt={testimonial.name}
              className="mx-auto -mt-16 h-24 w-24 rounded-full border-4 border-white/20 object-cover shadow-lg"
              src={testimonial.image}
            />
            <p className="mt-4 text-lg font-bold text-gray-900 dark:text-white">{testimonial.name}</p>
            <p className="mt-2 text-gray-600 dark:text-gray-300">"{testimonial.quote}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};
