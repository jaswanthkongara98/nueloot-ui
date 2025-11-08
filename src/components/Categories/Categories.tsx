import { FC } from 'react';

const categories = [
  { name: 'Men', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBljtSezPhCUlQYHJ0TlPBrzb3eQ2vKrcW-lfFmWUUDTGRiho2S4LGW5CzcxTrtQahH_HxUb99lODqCnqZc9_xzdx4EKFwLzhgztN5EWFlp-zouTZ4-w094U2ifXrUzWckc6g4usb5SEZEpcKPCA6o1jGsMYdtcFz_8zwVOJ0ef6lLSymvomZE2FC6s6yks_Z1v5Yn8GOA3th24Syl4tguF2e8AzMLliwBiYxMYGrJdJ8TiDVbOCsZ4iT57b-EZRYjGJz1CZIDyS-nF' },
  { name: 'Women', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEC0Az2hf1Ki52r-7PW5JO_ZjZOoXvBD7Ty4Em3zffW9qIEKohBhTdieCVsoY47ETaA4tj_xOK0AAXj2n5ikb72QH55sOSHwk-8gIIXg6cjfH58MOm0dJwzk7eB_3L-Xhajon8_Xu27nXtabx5bi2NAs_kBifRbQ122HOlpiGk-PS9S9peOXJn3y8D1lCR2MnuPEIvG5vMCivj0bZ7b7zFHrk5QIRKASTEauI1w4kyjCfjYB59OeALTdl-5RBJ4YIkZHUyXkBBJVHt' },
  { name: 'Kids', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDRhGKntXJVl3fIn2G07gDlfgSKOic5ZHqtD7TWWPg8TbXKXkO0fZqkl6kDjcYcoPoegzGeFPYPnDE9sUx-OL6WtQweC7KNmDHFBOOXt16pFJ9Ewsi5HtT4QzBWkVefUSGBzcSl-E3V38PSsgVnwQM8a2M_2_LYh1YrGrhB5wVonWD9Pt5eI57Szsg5HvUBSBhoU4idYZBkbRlwUtsu2C_nRs4bVSGkQ5y_oNlo7J8hkIiiCta3EmyhRzvXKH52y8xRXCqRWWs6ZRp' },
];

export const Categories: FC = () => {
  return (
    <section className="py-20">
      <h2 className="mb-10 text-center text-3xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(category => (
          <div key={category.name} className="group relative overflow-hidden rounded-xl shadow-lg">
            <div
              className="h-80 w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url("${category.image}")` }}
            />
            <div className="absolute inset-0 bg-black/40" />
            <p className="absolute bottom-6 left-6 text-2xl font-bold text-white">{category.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

