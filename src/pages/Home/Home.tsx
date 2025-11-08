import { FC } from 'react';

export const Home: FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      {/* Header/Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between whitespace-nowrap px-4 py-3">
          <div className="flex items-center gap-4 text-slate-900 dark:text-white">
            <div className="size-6 text-slate-900 dark:text-white">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">T-Shirt Co.</h2>
          </div>
          <nav className="hidden items-center gap-9 md:flex">
            <a className="text-sm font-medium text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary" href="#">Men</a>
            <a className="text-sm font-medium text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary" href="#">Women</a>
            <a className="text-sm font-medium text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary" href="#">Collections</a>
            <a className="text-sm font-medium text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary" href="#">Sale</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-slate-200/50 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-slate-200/50 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">person</span>
            </button>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-slate-200/50 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">shopping_bag</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="container mx-auto p-4 @container">
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 rounded-xl bg-cover bg-center bg-no-repeat p-4 text-center md:gap-8" data-alt="A diverse group of models wearing stylish t-shirts in a minimalist studio setting." style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDauU4aFvyUi1sYO19VTWrA4K-zoGlOBkdk61QqlqvHmSpJfdGyXStR6ON42orS-vue7R_xrly5jWJ9_4PHm9jbc2OMd0VBXSy5khLOc8ihd0Eb_oBAYmULcauZABWCZEBY2mby4tgIt08c-uA2X--lFhMvEHLEBeMsAQRbQpcqJEv8dScwmywIeOhlcUbGdwx32KC4FZ22zDxobZR44_7Sl_9p1t_rKOiPv__4tNNQoDpGiXe1Tlea_JZp1g0-VTQ1j-6tcBIuCjRR")'}}>
            <div className="flex flex-col gap-2">
              <h1 className="text-4xl font-black leading-tight tracking-tighter text-white @[480px]:text-6xl @[480px]:leading-tight">The Perfect Fit. The Ultimate Comfort.</h1>
              <h2 className="text-base font-normal leading-normal text-white @[480px]:text-lg @[480px]:leading-normal">Discover our collection of premium t-shirts, designed for modern living.</h2>
            </div>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary h-12 px-6 text-base font-bold leading-normal tracking-wide text-white transition-transform hover:scale-105">
              <span className="truncate">Shop Now</span>
            </button>
          </div>
        </section>

        {/* Category Cards */}
        <section className="container mx-auto p-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="A man wearing a classic white crew neck t-shirt against a grey background." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDChU82FOnytGfmeddXzs1Ppo0nJr4xo5cJHn24lHMQH9ZdZ0ddAGm74rVOeM9JSXiVfqUdsgSySQr1vXUX3YOQhgCme0GjgMd140dViOsEnjUCSWJcBmz6RdkjtAbti8QCu9KZevpcjQlKELFy1SIHvPt6UahIYBDG8LgX0QOKEI5zxIkc6zCMi_avk9GL_DdOXTpycKz0R8mINgwFb8j2E1o6uEzbtGs4eNI-BT4WzD7gzfX1HvKmPZeqn03Pea8A4SR-mEal_-M3")'}}></div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-lg font-bold text-white">Men</p>
              </div>
            </div>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="A woman in a stylish black t-shirt posing in an urban environment." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDx877dSG2Z1TLGAX5gCfT1xszv-DrVMKDe-GEgTZTdpRpl8SihrZ2YcduUiiA2-bcvnC7na4m35PCLsAly6WBPDG5IyM2VQTL27r2JojLdSCgvUbEBHYtcJBK9YtJziS6wkx05OkdhSaEFZCKweRmF1xenw6_3_xQ7ElVjPeNq91ZEUW0AGmJGtqcl_h6d34BhnSqxpXxFRViIH7AsOfHc5J0Kpg65ho7TWzUOGxVDmr1BVt8OILqwb07HdLpxbFsYbQ45U7GBFe5y")'}}></div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-lg font-bold text-white">Women</p>
              </div>
            </div>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="A person wearing a trendy oversized t-shirt with a graphic print." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjtMxR0seSNBTLvdxU_-_vdizayj1y5cdu-DR6qxGWR-rSBzvnXF4I7vg2efmAGG4l4Kq8_GyjDQm28JjFOOkQfZP1O3PtwTOVpDesHmate-7koMFRE5gkiKGnJULEqCfFYN-Ihyr4tLv--Rpkb8mSB3wrmL7ijvkdgVVb21iOk4uSoV40VSoBo4E4eulKfsPUXn6y5FhzilZTOjHyTF-KcCVEl0l9Yv6_IUH5zRg5sgY7rC9-m1VWxTBn8da2xxL3m4HcPqV4vOrB")'}}></div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-lg font-bold text-white">Oversized</p>
              </div>
            </div>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="Close-up of a person wearing a classic polo t-shirt with fine fabric texture." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAwKUh0sBCcw7kmCqq7C9EUHuPACaTU3kYuR-hC3PWWngiHGbwGJKxzz4E0vJ0mOGJxN1wINHQ_9AosF5qHe97SMnXDdBpCTWy9C8fO6-sCxxN1O8quCTPQRCxK6RWB7yzQZ4E3ItIXmlwX5Mui1403WDEKJfjz6Z3_kR9CKMCY760SvjXPI4Vl9gD3xdeMSJ6sfcimIEYE5V9186AzyU1KSSXvRSmmtJ0euRfLRicuRsaIDaRL_P3AWHuhySy8ivtaxeEScrtdLQ06")'}}></div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-lg font-bold text-white">Polos</p>
              </div>
            </div>
          </div>
        </section>

        {/* Best Sellers Grid */}
        <section className="container mx-auto p-4">
          <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tighter px-4 pb-3 pt-5 text-center">Best Sellers</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            <div className="group flex flex-col gap-3 pb-3">
              <div className="w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                <div className="aspect-[3/4] w-full bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105" data-alt="A plain white t-shirt on a hanger." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBwlUCqXFzzTaggpIZNT9CvOFesxNpELDwu3tTGBmdSwsy21pdbvt1Z5AtD8XAbYc8b-wo0ttk5FehWVo-mE4ds9F_RTVJkkECVJz-5j0S-ZXwFqXK1aIIo76JzOQ4txyg2UcnX6J15fuLIUErXhoQiHZxa0QUY9vsoyMA7bl65eQD8lMfTP_FFn0BOhQZw1Vx7cajgjFJ9uEQ9GLYDji7lQWW99kC9T5It0olz3Efb7RpuGFIY-GGrmT-qKWJGw-v-7vxD0zpKDABT")'}}></div>
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">Classic Crew Neck</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">$25.00</p>
              </div>
            </div>
            <div className="group flex flex-col gap-3 pb-3">
              <div className="w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                <div className="aspect-[3/4] w-full bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105" data-alt="A vintage-style faded grey t-shirt." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBYh9oKxKMapBNMjCLuw_6vOzFYS9PwylWzjaukuLVOoYos6pMpY8Ld74QV4VpnOwdo_pvIe0QsA1O-_3l7eBPiHlyfyZPnpNODYyejuXLIzNCnYmPoPzvCQjgtzmbMRbkCpD_OPKUcULqjv9OElqB4H_e5wqx0ojCZMi4N78WSHZBQB52KdLKC6GFJTZm8nlNM-vXbfNGzzsNBjmmFKz1c8VI3cdaMC_JMtchOQ4zI3Tkskbi0VNMOkDgfrNISp5GYWD16MTowXqCN")'}}></div>
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">Vintage Wash Tee</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">$30.00</p>
              </div>
            </div>
            <div className="group flex flex-col gap-3 pb-3">
              <div className="w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                <div className="aspect-[3/4] w-full bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105" data-alt="A thick, boxy-fit black t-shirt." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBiVb6KK32y-bK4iHGjpEn-xzO1RgajfxMLeUeVgxF5u-yUmOijDnfq46NXPa7JjabKgIxqSGbhpldFzQuJGcXFBqlZG0r2AbWhLDxMwZgAZ5q-mitySDJEMZuam-OzsXuEfRa0al0DWJndPDYmv-rH8eSueQ3YF6gGoSTkFfjQJcqwjFZCF2gWcuVERB9KBdnr_ZPir9DIUZllBUeavH7d8FuBf6zWJkhpT9GS3XBljpWQVGcozBzhImPj_h9kOPmUjNPs9DL2hbvd")'}}></div>
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">Heavyweight Box Tee</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">$35.00</p>
              </div>
            </div>
            <div className="group flex flex-col gap-3 pb-3">
              <div className="w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                <div className="aspect-[3/4] w-full bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105" data-alt="An essential navy blue v-neck t-shirt." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDQ68ebZ8JOp21zLFKE0tNQIUOLk7O-KDlo3kZVHpWm8Q-sNHU3P39nv1X4xfs4VZssTQutuzTPh3RRvcogHGnbnAG5rhpn9brrI5B2WGjDsYIAeLvES8SEgwm829jbIDlruKFqbuyr0KHgyCK2LUPT6dVH5UapgKveZetXlFqGlAweZEtjdwhtiXctXl5yOnoP3-rmop8MIWGmO7PkJcYC_aS7piDLUQtVvdsd0e9gLpSB4j9t3EaUCVpqxE4E2DpxnLW158b3kB-q")'}}></div>
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">Essential V-Neck</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">$25.00</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trending Collection Showcase */}
        <section className="container mx-auto p-4">
          <div className="flex flex-col items-center justify-center gap-8 rounded-xl bg-slate-100 p-8 dark:bg-slate-900 md:flex-row md:p-12">
            <div className="w-full md:w-1/2">
              <div className="aspect-square w-full rounded-lg bg-cover bg-center" data-alt="Models in a sunny outdoor setting wearing linen t-shirts." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAzhO2cPPPRyYJOIvdN8LrZsdMi1UI_0Q7db6sZXLOBwl00zat_3ow4n6BMURRWXuBvFLx_PIfgDAQpZrItTRV4bJT16IJSp4xqNmbihQGTwtvy4BD5ROX2GDp1YcC8V-FXgMiQT0PsxVCe11kx9vBZahG9XRV9Z5uuHmFZ5l2XkxWa0fFfg9TBj2Okw_haESTPs6jNTj-W4t7m_cOiKAlGSLf1cDd__A5rrrVBJI-ojOiWxOVp25bO0AKVvRN8kob2e4XJVhpY28lA")'}}></div>
            </div>
            <div className="flex w-full flex-col items-start gap-4 text-center md:w-1/2 md:text-left">
              <h3 className="text-3xl font-bold tracking-tighter text-slate-900 dark:text-white">The Summer Linen Collection</h3>
              <p className="text-slate-600 dark:text-slate-400">Lightweight, breathable, and effortlessly stylish. Our new linen blend t-shirts are designed to keep you cool and comfortable all season long.</p>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-slate-900 h-10 px-5 text-sm font-bold text-white transition-colors hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                <span className="truncate">Explore Collection</span>
              </button>
            </div>
          </div>
        </section>

        {/* Testimonial Slider */}
        <section className="container mx-auto p-4 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter text-slate-900 dark:text-white px-4 pb-6 pt-5">What Our Customers Say</h2>
          <div className="relative overflow-hidden rounded-lg bg-slate-100 p-8 dark:bg-slate-900">
            <div className="flex flex-col items-center">
              <div className="flex text-yellow-400">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
              </div>
              <blockquote className="mt-4 max-w-2xl text-lg font-medium text-slate-800 dark:text-slate-200">
                "The quality is insane. By far the most comfortable and best-fitting t-shirt I've ever owned. I'm already planning my next order!"
              </blockquote>
              <cite className="mt-4 font-semibold not-italic text-slate-600 dark:text-slate-400">Alex R.</cite>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="bg-slate-200 dark:bg-slate-800 py-16">
          <div className="container mx-auto flex flex-col items-center gap-4 p-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter text-slate-900 dark:text-white">Join The Club</h2>
            <p className="max-w-md text-slate-600 dark:text-slate-400">Get 10% off your first order and be the first to know about new drops and exclusive offers.</p>
            <form className="mt-4 flex w-full max-w-md flex-col gap-2 sm:flex-row">
              <input className="h-12 flex-grow rounded-full border border-slate-300 bg-white px-4 text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-primary" placeholder="Enter your email" type="email" />
              <button className="flex h-12 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-6 text-base font-bold text-white transition-transform hover:scale-105" type="submit">
                <span className="truncate">Subscribe</span>
              </button>
            </form>
          </div>
        </section>

        {/* Social Proof Gallery */}
        <section className="container mx-auto p-4">
          <h2 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tighter px-4 pb-6 pt-5 text-center">#TShirtCo</h2>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:gap-4">
            <div className="group relative aspect-square overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="User-generated content showing a person wearing our shirt at the beach." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAEhaCe7dyAvokj4MMl7B3gCZnH1kzlxxSduHyZufVLPjzVi6F0M8wT-pCAL_v91FxqIAmJNfyAEgu4MA2v9Ol77uTcxn9vAieqjVCYpLOrdux9XJvasInumLuzhtkM0lFARD7YT-_-hI8nVaogYnf6jyoiVCrOTvgvGj4MDc-mdOG5nXHUxVrZQOyHia9v7Nde4w_qSFl2my4E4gbjOLcA10R_QuWuTx97lhRdHjpL3NjVI3Fp3XNGK2YRbvxJj81Ci46cKnA8w5Qa")'}}></div>
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </div>
            <div className="group relative aspect-square overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="User-generated content: a flat lay of our t-shirt with accessories." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAzkpoDI1Zqjn3lQwN6c_cgmjqu-mXb9msr6o3LUlW0D2ip_NL4N24cIGBNN5gEApDAFDnLti76gmxNExwOrhjkVJ6Brf2bzhrsyvKkNKI-MbJTi_DwESXkGzXiwmfjjqSVLBFe8On7X2f_BT6ZtJhGKSuc3_r3ZNOjvDYzsQpiu-xz8GvQkEPWcjtawDeea_O_PNeDUGWcrHinQMOEop_Hw1IyMuf1FeJPA0MGBMC0yQon2SZGGymFzlh4UCnYZUTF8cVJ8_zmrKtv")'}}></div>
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </div>
            <div className="group relative aspect-square overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="User-generated content: a stylish person in a city wearing our tee." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDNRp9tsik94iM6gYSDVeb_bQaGIQXDYjAEUgeRXOsyka-reJ5orGUAV5QnnpbwOZg5cZOWm9beXVqWPe59irzLT_VLEUU7ckJdF74Z-YxATan7UDuZhb7r3Egli_P0tsNEM_6FM-BhoVyYE5tdoM-diy5YFy7zGNrp-Nlpokb1OEm2E2snegDGLPaarRVk-2_T6AUKG36ZKIs1u_ocprlvJPvOFyUDvsdCbfsRZcn1xB-fsXyybH9p3tLUTS-c4nB6DCzy4UP2RbIq")'}}></div>
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </div>
            <div className="group relative aspect-square overflow-hidden rounded-lg">
              <div className="absolute inset-0 h-full w-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110" data-alt="User-generated content: a close-up detail shot of our t-shirt's fabric." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDJ3JeiO1sazA8TXDlyQDnI4waRX631DtF8eXEdJpRFWGu9Ob4TcFiPHB-n9MKn4DqiT6O2DK31pv4kKlRNSqeMeUWf-ABBCO9uPqSMPKlvu5Wh6NXuJq_rYHXONcqKhQ_kBmuPP_2mWRIqqkwJ4cfcqej60xtEtQKARKIQtHZyJkz4goL_cAkyV5W9b78lae0io4nxUTAwscWhLLsHlD-xlZ5eygHYqO95qGmzbmyfNqkSUEL23joTx3ZWE8TRhwGIKw1OWiR5Ul3k")'}}></div>
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-16 md:grid-cols-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Men</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Women</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Collections</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Sale</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">Customer Service</h3>
            <ul className="mt-4 space-y-2">
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Contact Us</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Shipping & Returns</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">FAQ</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">About Us</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Careers</a></li>
              <li><a className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
              <a className="text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16.03 6.02,17.25 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z"></path></svg>
              </a>
              <a className="text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm3.62 6.13c.2.2.2.51 0 .71l-5.65 5.65c-.2.2-.51.2-.71 0l-2.82-2.82c-.2-.2-.2-.51 0-.71s.51-.2.71 0l2.47 2.47 5.3-5.3c.2-.2.51-.2.71 0zm-3.62 8.37c-3.03 0-5.5-2.47-5.5-5.5s2.47-5.5 5.5-5.5s5.5 2.47 5.5 5.5-2.47 5.5-5.5 5.5z" fillRule="evenodd"></path></svg>
              </a>
              <a className="text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M10,9.5V14.5L15,12L10,9.5Z"></path></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 dark:border-slate-800">
          <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
            <p className="text-sm text-slate-600 dark:text-slate-400">© 2024 T-Shirt Co. All rights reserved.</p>
            <div className="flex items-center space-x-2">
              {/* Payment method icons can be added here */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
