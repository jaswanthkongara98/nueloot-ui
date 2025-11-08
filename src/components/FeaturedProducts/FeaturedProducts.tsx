import { FC } from 'react';

const products = [
  {
    title: 'Abstract Art Tee',
    description: 'Express yourself with unique abstract designs.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY5rD9av2tKhzMshbt1rX-mNO0QLw96Hc8bgbP0Iex7i5bEnBXjag1FVzbe5alE8jCQgK7jeRU89U3p4XQwAZkzbJ7lIqdoLritq8nHbaYtV0t9YtHdUtg6HnbxOcdWDsSAKf3-PKmwAr8ZuhyH9pO-okdF0le2_WLGHRfnXx7YEByCpqEgUcABryziM35jaGRKg01ykS9PPYKKW927P0XjdL_Ngk-Y1nePi1IOXKz5B1Ji82JLVxlGYwISf_jcQs7hjc73-yuHnbQ',
  },
  {
    title: 'Nature Inspired Tee',
    description: 'Connect with nature through our inspired tees.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaWKnELWoPddOK2E7eTL_Luvsyam90ExtM2bF61b8PnxRMWGlMJxiJQiPVj5_xkIhgQ4he9Ro-gq-sJKyfvIg55kttP_747yRc5c2tLaWrSexHnWeaFC0Operjn3o6RWlNPnutz2WJnGVyxQ2ozNzw08Qa1MDehQjbuvrABeYoXDdkCOCCoCm94P6GsII98MQvO6xUzXxSPs0fm7NNLsTDNfz2qrRpVYr-mPlkU2S4iMX9Zrw2P6IUpx43EkI1udD760T0CL2WUCpL',
  },
  {
    title: 'Geometric Pattern Tee',
    description: 'Modern geometric patterns for a stylish look.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrC-B9LMxPuDJlEmEwQHpJgIp4nHt-ZTVsxN5PHT-N55AlIE-DCNEc8ZB3CkzG0UZ5l-OW2qTrD1binbi-qnLOWtiPgL_mKr2_ADTIXMj3nz9NWKWcCH3IE76PhO8U-w-HPKr3vh8AzcIWle2wuCw44Iw8rCcwj6kj0G-GSvrDFY6ZHxwQ4ZuGilL_88TfDXHlYYk-iwXhFA5FrfFA1wDJKZJ8_6KPi-bc5GcmoH8RAYqAN1VBg7DhgtMH8Qgx_fLjF9g8fU6ZLxzj',
  },
];

export const FeaturedProducts: FC = () => {
  return (
    <section className="py-20">
      <h2 className="mb-10 text-center text-3xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {products.map(product => (
          <div key={product.title} className="group transform transition-transform duration-300 hover:-translate-y-2">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <div
                className="h-96 w-full rounded-t-lg bg-cover bg-center"
                style={{ backgroundImage: `url("${product.image}")` }}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{product.title}</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{product.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};