import { FC } from 'react';

export const ProductDetails: FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-10 py-3 bg-background-light dark:bg-background-dark/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 text-slate-900 dark:text-white">
              <div className="size-6 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
                </svg>
              </div>
              <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">T-Shirt Co.</h2>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" href="#">New Arrivals</a>
              <a className="text-slate-900 dark:text-white text-sm font-bold leading-normal" href="#">T-Shirts</a>
              <a className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" href="#">Collections</a>
              <a className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal" href="#">Sale</a>
            </nav>
          </div>
          <div className="flex flex-1 justify-end items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-slate-200/50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
                <span className="material-symbols-outlined">favorite</span>
              </button>
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-slate-200/50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
                <span className="material-symbols-outlined">shopping_bag</span>
              </button>
            </div>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="Avatar of a smiling person" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCQRur1Tscel5AHubDyKGZGEoi3qHb7vG9ryNDn7uKcLU9CM_wDaGJ4sLtZwtMX-GH0mKw7Ggfo277eKoKF57OGtTZ3lKeivw0Ej2rK5SsdoZuSrMOQsng0FLm1M7ZFGiPgspnkbFuUEgzDwIJYQw3_qng1fZN6yqVl3gcvstVaSXsc3idYZJIru7uIy_p7vyzJDBuG1yMb168ZmqFr9LWyjUeJV1-GFjZZvdNolLEhHBGo7QwQJ815RW16QYdEIrMVEHSLHpcXC2By")'}}></div>
          </div>
        </header>

        <main className="flex flex-1 justify-center py-8 px-4 sm:px-6 lg:px-8">
          <div className="layout-content-container flex flex-col w-full max-w-7xl flex-1 gap-8">
            <div className="flex flex-wrap gap-2 px-4">
              <a className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal hover:text-primary" href="#">Home</a>
              <span className="text-slate-400 dark:text-slate-500 text-sm font-medium leading-normal">/</span>
              <a className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal hover:text-primary" href="#">T-Shirts</a>
              <span className="text-slate-400 dark:text-slate-500 text-sm font-medium leading-normal">/</span>
              <span className="text-slate-900 dark:text-white text-sm font-medium leading-normal">The Essential Crew Neck</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
              <div className="lg:col-span-3">
                <div className="w-full gap-2 overflow-hidden aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto rounded-xl grid grid-cols-[1fr_1fr] grid-rows-[2fr_1fr_1fr]">
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none col-span-2 row-span-2" data-alt="Model wearing the black essential crew neck t-shirt" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBFpRefOM1IGereB2tVj9RSZsiMim4ZNmE-Ra2t1otQIfJZ2Eyac5PB696lklJvoKWLS3WGXwomoq4BOXmTtd3UfcxyU_AxZMPXAucCzC0wZ6F4vAKVYKzgdfbqGbKBcxlQaqta8bxSbUSqYKoKUX1oDLmF3VmfzHEg1lsd8icRKxuxFXNPm_nBvboREXuZXDrGSaZCDRQRpB3kI-bQuaTIcqNCxWvlsJBbBogxamqkFaJhH8TYsuX1T4VIbo0HVp8-8KqlnV5Ya_KT")'}}></div>
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none" data-alt="Close up of the t-shirt fabric" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBuk29MIXxum9QiG7gsQKP9yxhkKZCgFcb-y3c9HfwUTF5JApQfavOpEbKTPX6FiWbqIfaNiQF_WH9Zu2rb1OKCGeKxOJFvZ_aNK4-lBNmig_2e5Ouaaz77xHI8ovNA4Vin48ucsfRhUgXaocb-R0OnzucPPPt6RTB8hFhOD8BYAmw59MYnLYz60NFulVGI6mRTXTc_boH1ryjW-oKntNnlP0_vFRmB42jgtBQ10fbh7nnvgSVajIhGp3GAefn3YgPTExyWYe_jpFOJ")'}}></div>
                  <div className="w-full h-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none" data-alt="Back view of the model wearing the t-shirt" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC3uGFkeJ0oZrJ9-R5fIW51IfHI5adRd8zU-nUPNvsMe9faF3h4AgF478vVSAlaRzxqSy_zzICtIvAhrg_TrTDlFwcDmMcfPTEJMcWsQATwE_d1ByBuXr1kd7rGnPphtD-pIXS4rwrJKzaEvy1d6Qmj4ef4zwPgO3zoNxO18hHih3rL_sJrxeR72UDICuLefwXv-Y4sK2G5n-BO0A4LXrwle191rGIcxdHOCYTi3Sc-pBtHpd2POPEesWlgVFwhFcRKz5wN9TB5LBWc")'}}></div>
                </div>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">The Essential Crew Neck</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Crafted for comfort, designed for style. Your new favorite tee.</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex gap-0.5 items-center">
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined text-slate-300 dark:text-slate-600">star</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">4.5 (128 reviews)</p>
                </div>

                <p className="text-slate-900 dark:text-white text-3xl font-bold">$35.00</p>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">Color</label>
                    <div className="flex items-center gap-3">
                      <button className="size-8 rounded-full bg-slate-900 ring-2 ring-primary ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark"></button>
                      <button className="size-8 rounded-full bg-white border border-slate-300"></button>
                      <button className="size-8 rounded-full bg-slate-400"></button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">Size</label>
                    <div className="flex flex-wrap gap-3">
                      <button className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:border-primary hover:text-primary">S</button>
                      <button className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium border border-primary">M</button>
                      <button className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:border-primary hover:text-primary">L</button>
                      <button className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:border-primary hover:text-primary">XL</button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">Quantity</label>
                    <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg w-fit">
                      <button className="px-3 py-2 text-slate-600 dark:text-slate-400 hover:text-primary">
                        <span className="material-symbols-outlined">remove</span>
                      </button>
                      <input className="w-10 text-center border-0 bg-transparent text-slate-900 dark:text-white focus:ring-0" type="text" defaultValue="1" />
                      <button className="px-3 py-2 text-slate-600 dark:text-slate-400 hover:text-primary">
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4">
                  <button className="w-full flex items-center justify-center rounded-lg h-12 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90">Add to Cart</button>
                  <button className="w-full flex items-center justify-center rounded-lg h-12 bg-primary/20 dark:bg-primary/30 text-primary dark:text-primary text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 dark:hover:bg-primary/40">Buy Now</button>
                </div>
              </div>
            </div>

            <div className="pt-12">
              <div className="border-b border-slate-200 dark:border-slate-700">
                <nav aria-label="Tabs" className="flex -mb-px gap-6">
                  <a className="shrink-0 border-b-2 border-primary px-1 pb-4 text-sm font-medium text-primary" href="#">Description</a>
                  <a className="shrink-0 border-b-2 border-transparent px-1 pb-4 text-sm font-medium text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-700 dark:hover:text-slate-200" href="#">Details & Fit</a>
                  <a className="shrink-0 border-b-2 border-transparent px-1 pb-4 text-sm font-medium text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-700 dark:hover:text-slate-200" href="#">Size Guide</a>
                </nav>
              </div>
              <div className="py-6 text-slate-600 dark:text-slate-300 space-y-4">
                <p>Introducing the Essential Crew Neck, the cornerstone of any modern wardrobe. This t-shirt isn't just a piece of clothing; it's a statement of effortless style and unparalleled comfort. Designed for the discerning individual, it blends timeless design with premium materials to create a tee you'll reach for day after day.</p>
                <p>Perfect for layering or wearing on its own, its versatile design pairs seamlessly with everything from your favorite denim to tailored trousers. Elevate your basics with the Essential Crew Neck.</p>
              </div>
            </div>

            <div className="pt-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Customer Reviews</h2>
                <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-primary/20 dark:bg-primary/30 text-primary dark:text-primary gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-4">Write a Review</button>
              </div>

              <div className="flex flex-col md:flex-row gap-8 lg:gap-12 py-8 border-b border-slate-200 dark:border-slate-700">
                <div className="flex flex-col gap-2">
                  <p className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">4.5</p>
                  <div className="flex gap-0.5">
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined fill text-primary">star</span>
                    <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1, 'opsz' 24, 'wght' 400, 'GRAD' 0", clipPath: 'inset(0 50% 0 0)'}}>star</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-normal">Based on 128 reviews</p>
                </div>

                <div className="grid min-w-[200px] max-w-[400px] flex-1 grid-cols-[20px_1fr_40px] items-center gap-x-3 gap-y-3">
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal">5</p>
                  <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="rounded-full bg-primary" style={{width: '60%'}}></div></div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal text-right">60%</p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal">4</p>
                  <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="rounded-full bg-primary" style={{width: '25%'}}></div></div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal text-right">25%</p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal">3</p>
                  <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="rounded-full bg-primary" style={{width: '10%'}}></div></div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal text-right">10%</p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal">2</p>
                  <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="rounded-full bg-primary" style={{width: '3%'}}></div></div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal text-right">3%</p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-normal leading-normal">1</p>
                  <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="rounded-full bg-primary" style={{width: '2%'}}></div></div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal text-right">2%</p>
                </div>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-700">
                <div className="py-6 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-800 dark:text-slate-200">Amazing Quality!</p>
                      <div className="flex">
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">May 24, 2024</p>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">The fabric is incredibly soft and the fit is perfect. It feels very premium, and I've already gotten compliments on it. Will be buying in more colors!</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Alex R.</p>
                </div>

                <div className="py-6 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-slate-800 dark:text-slate-200">My new favorite T-shirt</p>
                      <div className="flex">
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                        <span className="material-symbols-outlined fill text-primary">star</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">May 20, 2024</p>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">Exactly what I was looking for. Simple, elegant, and comfortable. It washes well without losing its shape. Highly recommended.</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Jessica P.</p>
                </div>
              </div>
            </div>

            <div className="pt-12">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">You Might Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: 'The V-Neck Tee', price: '$35.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-n1K5OMSL98NeXpWYXPj_HOCHZOvlyQGG3B0GkMtwXGQ3von3tAGZ4KkhzKm_hScgtYuka_oF4nriQvoR_YAmnDwN_AFM0ZhzaqWp0qk0fHwPP7RrOuRU_pjdCIraHpRZ3Tl1m_YckiPrhQkSm6vRz928dFtclPu_cGoOASvV7UBnA7tjU-JJ-2-6s0qttA0Lb2C1tI23FUx7lixObz5v_D6bJ_HPzYpF83pXLQ5sai6UHJ8FEd8zYXHCO33wRucAewSxDgoieOlF' },
                  { name: 'The Pocket Tee', price: '$40.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkntCP4J8Kz-51i0h7K5YJLgXoa-FjsYc7mW0cYgvmIKxTdqhJdSyQ3d6lUC_WUQJII8xQTHTDLlRuAEkCleSPH-2H0lb0Z3P81w4XTwmRPjlgsFusbgEZQe13aAktjJZH8MqSK8lkrDvDTFT-Umq5DTLShj5I2pgpgw_1HE4spCUpIqQP1Y-vDGZxhSb2LTh_Bl6MuULC2m_HjLF86-N_0l_NHuxvnHXNgEyF7A702b1bCytKPOTL71pCT-bguSESs0MvqKpIOZKL' },
                  { name: 'The Long Sleeve Tee', price: '$45.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiTiShRu_OtxTAiuVBw4gb_9paiYS7ct-erezZ8NW7xW3AnbnKOayH3dOIesXR13uGkSR9YKzvyj1ThrOHw82si0iyygvCjEG3bz_iR3jRdFCoGuDpXo6MPaDXk6_94A1iOjuYr19t45vf6TpcQcXmUOASSys-1vJVk4xVwNAaYCMpmn0cWKhHBGngvt54Dk72MLo-AXLBoWsijzIvNhO-_mh99eBBX7jpHJUM7tKUy9WLrOaeE9ALgS22ceFq_iSkpFywWaG2lIDl' },
                  { name: 'The Vintage Wash Tee', price: '$42.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5odQQZunilR1DNcevS-IsrydRH9uGOd_3kTj0q2PMzRc8BvR4Bh1FhMFq3fZ5kyMsyIHcUcTjciAJD9qjZ0-mBroSX0CQ2A3IuVVr8dkGFgLTbIuwKyyDdCOtaNa-n0_w-uEv4MVm5Zsbw5wzhioQWZa-fMQ6qbLJqB_IIXrqVHxMwEG45jWuYCeKEEwiotWxwCGQ8VZfHss7YWWmqN8Uwvr729KzUqiu8VWbNIb7m831n6_fw5xUJ2mwHgVDNI23oWz4zrs92kSV' },
                ].map((product, index) => (
                  <div key={index} className="flex flex-col gap-3 group">
                    <div className="aspect-[4/5] bg-cover bg-center rounded-lg overflow-hidden relative">
                      <div className="w-full h-full bg-center bg-no-repeat bg-cover" style={{backgroundImage: `url("${product.image}")`}}></div>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary">{product.name}</h3>
                      <p className="text-slate-500 dark:text-slate-400">{product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

