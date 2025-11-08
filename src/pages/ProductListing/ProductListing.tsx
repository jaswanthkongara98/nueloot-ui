import { FC } from 'react';

export const ProductListing: FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <header className="sticky top-0 z-50 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-sm border-b border-solid border-border-light dark:border-border-dark px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary text-2xl">styler</span>
                <h2 className="text-text-light dark:text-text-dark text-lg font-bold tracking-[-0.015em]">T-Shirt Co.</h2>
              </div>
              <nav className="hidden md:flex items-center gap-9">
                <a className="text-text-light dark:text-text-dark text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">Men</a>
                <a className="text-text-light dark:text-text-dark text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">Women</a>
                <a className="text-text-light dark:text-text-dark text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">New Arrivals</a>
                <a className="text-text-light dark:text-text-dark text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">Collections</a>
              </nav>
              <div className="flex items-center gap-2">
                <button className="flex items-center justify-center rounded-full h-10 w-10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <span className="material-symbols-outlined text-text-light dark:text-text-dark">search</span>
                </button>
                <button className="flex items-center justify-center rounded-full h-10 w-10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <span className="material-symbols-outlined text-text-light dark:text-text-dark">favorite</span>
                </button>
                <button className="flex items-center justify-center rounded-full h-10 w-10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <span className="material-symbols-outlined text-text-light dark:text-text-dark">shopping_bag</span>
                </button>
                <button className="flex items-center justify-center rounded-full h-10 w-10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <span className="material-symbols-outlined text-text-light dark:text-text-dark">person</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="col-span-1 lg:sticky lg:top-24 h-fit bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-text-light dark:text-text-dark">Filters</h3>
                <button className="text-sm font-medium text-primary hover:underline">Clear All</button>
              </div>
              <div className="space-y-6">
                {/* Size Filter */}
                <div>
                  <h4 className="font-semibold mb-3 text-text-light dark:text-text-dark">Size</h4>
                  <div className="flex flex-wrap gap-2">
                    <button className="h-10 w-10 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm font-medium hover:border-primary dark:hover:border-primary focus:bg-primary focus:text-white dark:focus:bg-primary">S</button>
                    <button className="h-10 w-10 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm font-medium hover:border-primary dark:hover:border-primary focus:bg-primary focus:text-white dark:focus:bg-primary">M</button>
                    <button className="h-10 w-10 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm font-medium hover:border-primary dark:hover:border-primary focus:bg-primary focus:text-white dark:focus:bg-primary bg-primary text-white border-primary">L</button>
                    <button className="h-10 w-10 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm font-medium hover:border-primary dark:hover:border-primary focus:bg-primary focus:text-white dark:focus:bg-primary">XL</button>
                    <button className="h-10 w-10 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm font-medium hover:border-primary dark:hover:border-primary focus:bg-primary focus:text-white dark:focus:bg-primary">XXL</button>
                  </div>
                </div>

                {/* Color Filter */}
                <div>
                  <h4 className="font-semibold mb-3 text-text-light dark:text-text-dark">Color</h4>
                  <div className="flex flex-wrap gap-3">
                    <button className="size-8 rounded-full border border-border-light dark:border-border-dark bg-black ring-2 ring-offset-2 ring-offset-surface-light dark:ring-offset-surface-dark ring-primary"></button>
                    <button className="size-8 rounded-full border border-border-light dark:border-border-dark bg-white"></button>
                    <button className="size-8 rounded-full border border-border-light dark:border-border-dark bg-gray-400"></button>
                    <button className="size-8 rounded-full border border-border-light dark:border-border-dark bg-blue-900"></button>
                    <button className="size-8 rounded-full border border-border-light dark:border-border-dark bg-red-700"></button>
                    <button className="size-8 rounded-full border border-border-light dark:border-border-dark bg-green-800"></button>
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h4 className="font-semibold mb-3 text-text-light dark:text-text-dark">Price Range</h4>
                  <div className="relative h-1 bg-border-light dark:bg-border-dark rounded-full">
                    <div className="absolute h-1 bg-primary rounded-full" style={{left: '10%', width: '60%'}}></div>
                    <div className="absolute -top-1.5 size-4 bg-white dark:bg-gray-300 rounded-full border-2 border-primary cursor-pointer" style={{left: '10%'}}></div>
                    <div className="absolute -top-1.5 size-4 bg-white dark:bg-gray-300 rounded-full border-2 border-primary cursor-pointer" style={{left: '70%'}}></div>
                  </div>
                  <div className="flex justify-between mt-3 text-sm text-subtle-text-light dark:text-subtle-text-dark">
                    <span>$45</span>
                    <span>$80</span>
                  </div>
                </div>

                {/* Category Filter */}
                <div>
                  <h4 className="font-semibold mb-3 text-text-light dark:text-text-dark">Category</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3">
                      <input checked className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm text-text-light dark:text-text-dark">T-Shirts</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm text-text-light dark:text-text-dark">Long Sleeves</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" type="checkbox" />
                      <span className="text-sm text-text-light dark:text-text-dark">Polos</span>
                    </label>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center rounded-lg h-11 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors">Apply Filters</button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="col-span-1 lg:col-span-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <p className="text-text-light dark:text-text-dark text-3xl sm:text-4xl font-black tracking-[-0.033em]">Men's T-Shirts</p>
                  <p className="text-subtle-text-light dark:text-subtle-text-dark text-base font-normal">Showing 24 of 120 products</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-subtle-text-light dark:text-subtle-text-dark whitespace-nowrap">Sort by:</p>
                  <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark px-4">
                    <p className="text-text-light dark:text-text-dark text-sm font-medium">Newest</p>
                    <span className="material-symbols-outlined text-text-light dark:text-text-dark">expand_more</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
                {/* Product Cards */}
                {[
                  { name: 'Classic Crew Neck Tee', price: '$45.00', rating: 4.5, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKe3hdybQw-aku-NNxBayE7BWjhTK_sPCR5B-V1adbYzCHnZdKH8-0PvIzFtxFMNBy0Pwu6NgO4FP22gIBeEK8WC_peY2qRclxIaxaugxtb3ISKLnxxCrdW6v2G57zzeCxQVHw_UDX_mhnf4_C-XSwCAuxERT2TnWNjkiAKVsaa6RKvIKl2lvGR2f-qSqlS4PT2hTdYYYMOb0rHskoyKAiQJ5KJXDt1eAGq_ITKZI4ElLC2e0FxDFcfqw-kRZOQno3ByVqfmV411P9', filled: false },
                  { name: 'Vintage Wash T-Shirt', price: '$55.00', rating: 5.0, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCN4WaZnBQRGKvGLqiYVW1NZLeCNKOZx_zK6POpgEtiXYgUMAkrh0UtmDiXFKWCRJ6qbX0b4ofpok6gE3bvKTstZ2a6tZxI_Ozhm_a7__CszlqccO3TsHZ6RbcgA6S-YUW1cC3GcT95yvOQRNR1H02gK3I1XLUd-O2SWQHVJzk0afRA3o09T4PvRZSTMSgRUegXIwZiivEFr12FrwHV1L-GhnW0Ug1vAk4VEIEhIJ9H5BWCLBL6_D3jW4wxJ-e58U7rgcCASsErm_x2', filled: true },
                  { name: 'Organic Cotton V-Neck', price: '$50.00', rating: 4.2, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp7hrZ8dD7aCNyPbAsIJK5FB71iAEYJex0GIVBGeor2T_UyayY13Xjg2Pz_WHqR3uuPOVk8FfKxO-G14EBUjOIXLSx65ioyzlLKFW427jAyuS11BPtnzVdIrNScylfYkiasYEr2u4Z6c2A_4muVSshqHTZ5RdoIY5wwzc2qAOcui36FbksZ4XxO-FMM1jq0w8YAZRXu5q1k_EbzehBKKgaAsImkb-0roBEoCAdK0YSSGk8fTujybLXl5aGY_XJ5d8cyXRZ73VbOr9o', filled: false },
                  { name: 'Slim Fit Henley', price: '$60.00', rating: 4.7, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtJcsFT3aZWNDXHyPtffW-fRXW8eQKWzoe6acpM7YtdbGEKqXv4nVicaiQDsbmxZ5Zl8tn0UHBLujMEx1AXK4AMycxMFVDe9omw44ffzsDMGgEAsHT9BT8NXZGZC02Z9AQYB3TxLNM-e2gpq_BmQTA2hQDb6aU8fDAXbeMuG9ftLJm8OHxCCZ5le-xEEQYNomoNm7Es9wjMkoi79W6Eea_eYtzUVLSAaM2pWP2rnJbgq0pA6O6PV9QqzQMzWmqNBlVmJ2TMgBTZOpI', filled: false },
                  { name: 'Graphic Print Tee', price: '$48.00', rating: 4.4, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTtJ2MEk5_W4m931SmTotfmGqiWyGXp5wK1p3y6GEiM_9nSdBrcJtBOpjhZjM9jS8ppUYnOl1XqwBE7g_rh4YlgOMcJvnZvMS1PWPDH1OhdvcTK8OUX-gZxWw--QQkbRX2IMcB8uofxH25uMMkwFNYnKzvSDMNpOxhftyLjadYchzAEYiCvs1vMkAKlGSlrOHA3VPjqTl2GlHjgzgUpi4OQxICgJ8I1siTanpoe7SbKU0SW3WRdhzDtONZQzXIEC0g5ncReNkLcTty', filled: false },
                  { name: 'Long Sleeve Pocket Tee', price: '$65.00', rating: 4.9, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp5X9x_E9kKpGWKb30HhL64gCpVQKxDbGJR1rPhEjiceCIAqPF0mG1Q0qvLgxHGiym5sCUBxaFewhYtPYrMaxr6aMoN4TpNIV_26zjApUD_3NWDeW1Z0i6vFJV9CeE2s4Xv-SdmxwZeIeOFXUKA8GYUAO0b5UQPYbQ1wTzKWbXGAxGF0hAFRYtCP6hxhCeLx-bi4ZAyIGsKuR8PlAbVmfI2wVk99e8C6vVebULob4GPLcquiSNHMBzzecxTVuHQJ0bNt1wyyz5YLDq', filled: true },
                  { name: 'Striped Cotton T-Shirt', price: '$52.00', rating: 4.5, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbuaEJeQkTb1QCvzPS4xt2NQKir6St-bUyBu59JgJVu230RXiLOQrvY2u8kZ2jGlb_Vz0_kpGRnXXM6Afs3o18yQYyh9KNAup4B8Hf9quPf5wT3w_5pcXCEv57SLyympASXzVwxrTh5TUJWKxIvJXo1Iclhc-1Qg3gSw6B6WropllRL2Od3D9SeO3WAoqY8DwYoTVL7YtV-HVcaQEp5wf0ZBKJmYxst2_m29jiiyMWGqd59Bp8s0wcm7rHx6dDasLRGaq06MZDBFhX', filled: false },
                  { name: 'Essential Pocket Tee', price: '$45.00', rating: 4.8, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD4SZ071Jtl1OMx0NoEDKT5OuYOyQc64Lqci-8BjNitEiYBX5YwSoq1raceLQC0Iw5nQqzsD_htEp8TCBX2ZRYLD7TGhFFe02jOSxCgXpM4_al2bF200VOw0in8cqcgM_7YQn_CoFQW6zPj5fAMVGO_EC9ONoPZmWI_YGRRLB5aQeknkrY6xXeUUoRKnwiws6HRM3Q2hTPONA8Ze6hnEQT6Pz4o1HPEpFJISkS6MsWNBIzxE_D5okcgXUfODYRVT5ProTLJKA5fMe0', filled: false },
                  { name: 'Heavyweight Crew Neck', price: '$70.00', rating: 4.9, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNVHUouvszwNtuECgi63zH7LAb7tQ2zffTclafwHxYu0t0sKXzvXT2J9nGY2dixFDJVhxrGCa8slt4dkHloDYAymVX8OiwgA25kQiPWsGDd3PXR46uoFhLlwhyGlqZSxggg34uMZNb5cT856aODAl4RUs1JVP4_4Hh5Xd7uNM31QcXnmjywP1WXfH-LPW3XZ9raYjL-TOW6aSM0clDDrpQ5r5hWUo9cPxK5YjLxtZGVP6wO0Asx0bahIUyU4oMr1jatiS2wBlFsOuO', filled: false },
                ].map((product, index) => (
                  <div key={index} className="flex flex-col gap-3 group">
                    <div className="relative overflow-hidden rounded-xl">
                      <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-xl transition-transform duration-300 ease-in-out group-hover:scale-105" style={{backgroundImage: `url("${product.image}")`}}></div>
                      <button className="absolute top-3 right-3 flex items-center justify-center h-8 w-8 rounded-full bg-white/50 dark:bg-black/50 backdrop-blur-sm text-text-light dark:text-text-dark opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined" style={{fontVariationSettings: product.filled ? "'FILL' 1" : "'FILL' 0"}}>favorite</span>
                      </button>
                    </div>
                    <div>
                      <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal">{product.name}</p>
                      <p className="text-subtle-text-light dark:text-subtle-text-dark text-sm font-normal leading-normal">{product.price}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => {
                          const filled = i < Math.floor(product.rating);
                          const half = i === Math.floor(product.rating) && product.rating % 1 >= 0.5;
                          return (
                            <span key={i} className="material-symbols-outlined text-yellow-500 !text-[16px]" style={{fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0"}}>
                              {half ? 'star_half' : 'star'}
                            </span>
                          );
                        })}
                        <span className="text-subtle-text-light dark:text-subtle-text-dark text-xs ml-1">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center mt-12">
                <a className="flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 rounded-full" href="#">
                  <span className="material-symbols-outlined">chevron_left</span>
                </a>
                <a className="text-sm font-bold flex size-10 items-center justify-center text-white bg-primary rounded-full mx-1" href="#">1</a>
                <a className="text-sm font-normal flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 rounded-full mx-1" href="#">2</a>
                <a className="text-sm font-normal flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 rounded-full mx-1" href="#">3</a>
                <span className="text-sm font-normal flex size-10 items-center justify-center text-subtle-text-light dark:text-subtle-text-dark rounded-full mx-1">...</span>
                <a className="text-sm font-normal flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 rounded-full mx-1" href="#">10</a>
                <a className="flex size-10 items-center justify-center text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 rounded-full" href="#">
                  <span className="material-symbols-outlined">chevron_right</span>
                </a>
              </div>
            </div>
          </div>
        </main>

        <footer className="bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark mt-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="font-bold mb-4 text-text-light dark:text-text-dark">Shop</h4>
                <ul className="space-y-2">
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">Men</a></li>
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">Women</a></li>
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">New Arrivals</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-text-light dark:text-text-dark">Customer Service</h4>
                <ul className="space-y-2">
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">Contact Us</a></li>
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">Shipping & Returns</a></li>
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">FAQ</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-text-light dark:text-text-dark">Company</h4>
                <ul className="space-y-2">
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">About Us</a></li>
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">Careers</a></li>
                  <li><a className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">Press</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-text-light dark:text-text-dark">Follow Us</h4>
                <div className="flex space-x-4">
                  <a className="text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">
                    <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path></svg>
                  </a>
                  <a className="text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">
                    <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
                  </a>
                  <a className="text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary" href="#">
                    <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm-1.002 6.363a4.733 4.733 0 100 9.467 4.733 4.733 0 000-9.467zM12 15.65a3.65 3.65 0 110-7.3 3.65 3.65 0 010 7.3zm5.212-9.22a1.14 1.14 0 11-2.28 0 1.14 1.14 0 012.28 0z" fillRule="evenodd"></path></svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t border-border-light dark:border-border-dark pt-8 text-center text-sm text-subtle-text-light dark:text-subtle-text-dark">
              <p>© 2024 T-Shirt Co. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

