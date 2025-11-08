import { FC } from 'react';

export const Checkout: FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 px-4 sm:px-8 md:px-16 lg:px-24 py-4">
          <div className="flex items-center gap-4 text-gray-900 dark:text-white">
            <div className="size-6 text-primary">
              <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 14.5L6 12l1.41-1.41L10.5 14.67l6.09-6.09L18 10l-7.5 7.5z"></path>
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-tight">T-Shirt Co.</h2>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-bold leading-normal tracking-wide text-gray-600 dark:text-gray-300">
            <span className="material-symbols-outlined text-base">lock</span>
            <span>Secure Checkout</span>
          </div>
        </header>

        <main className="px-4 sm:px-8 md:px-16 lg:px-24 py-10 flex-1">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-between gap-4 mb-8">
              <p className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Checkout</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 xl:gap-16">
              {/* Left Column: Shipping & Payment */}
              <div className="w-full lg:w-3/5">
                <div className="flex gap-3 pb-6 border-b border-gray-200 dark:border-gray-800">
                  <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary pl-4 pr-4">
                    <p className="text-white text-sm font-medium leading-normal">Address</p>
                  </div>
                  <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 pl-4 pr-4">
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium leading-normal">Payment</p>
                  </div>
                  <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-200 dark:bg-gray-800 pl-4 pr-4">
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium leading-normal">Review</p>
                  </div>
                </div>

                <div className="py-6">
                  <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Shipping Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                    <div className="md:col-span-2">
                      <label className="flex flex-col w-full">
                        <p className="text-gray-800 dark:text-gray-200 text-base font-medium leading-normal pb-2">Full Name</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="Enter your full name" defaultValue="" />
                      </label>
                    </div>
                    <div className="md:col-span-2">
                      <label className="flex flex-col w-full">
                        <p className="text-gray-800 dark:text-gray-200 text-base font-medium leading-normal pb-2">Address</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="123 Main Street" defaultValue="" />
                      </label>
                    </div>
                    <div>
                      <label className="flex flex-col w-full">
                        <p className="text-gray-800 dark:text-gray-200 text-base font-medium leading-normal pb-2">City</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="New York" defaultValue="" />
                      </label>
                    </div>
                    <div>
                      <label className="flex flex-col w-full">
                        <p className="text-gray-800 dark:text-gray-200 text-base font-medium leading-normal pb-2">Postal Code</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="10001" defaultValue="" />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="py-6 mt-4 border-t border-gray-200 dark:border-gray-800">
                  <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-5 pt-5">Payment</h2>
                  <div className="space-y-4">
                    <div className="flex items-center p-4 border border-primary dark:border-primary rounded-lg bg-primary/10 dark:bg-primary/20">
                      <input defaultChecked className="h-4 w-4 text-primary bg-gray-100 border-gray-300 focus:ring-primary dark:focus:ring-primary dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" id="credit-card" name="payment-method" type="radio" />
                      <label className="ml-3 block text-sm font-medium text-gray-900 dark:text-gray-100" htmlFor="credit-card">Credit / Debit Card</label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                      <div className="md:col-span-2">
                        <label className="flex flex-col w-full">
                          <p className="text-gray-800 dark:text-gray-200 text-base font-medium leading-normal pb-2">Card Number</p>
                          <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="•••• •••• •••• ••••" defaultValue="" />
                        </label>
                      </div>
                      <div>
                        <label className="flex flex-col w-full">
                          <p className="text-gray-800 dark:text-gray-200 text-base font-medium leading-normal pb-2">Expiration Date</p>
                          <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="MM / YY" defaultValue="" />
                        </label>
                      </div>
                      <div>
                        <label className="flex flex-col w-full">
                          <div className="flex items-center gap-2 pb-2">
                            <p className="text-gray-800 dark:text-gray-200 text-base font-medium leading-normal">CVV</p>
                            <span className="material-symbols-outlined text-base text-gray-400 dark:text-gray-500 cursor-help" title="3-4 digit code on the back of your card">help</span>
                          </div>
                          <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="•••" defaultValue="" />
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center p-4 border border-gray-300 dark:border-gray-700 rounded-lg">
                      <input className="h-4 w-4 text-primary bg-gray-100 border-gray-300 focus:ring-primary dark:focus:ring-primary dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" id="paypal" name="payment-method" type="radio" />
                      <label className="ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="paypal">PayPal</label>
                    </div>

                    <div className="flex items-center p-4 border border-gray-300 dark:border-gray-700 rounded-lg">
                      <input className="h-4 w-4 text-primary bg-gray-100 border-gray-300 focus:ring-primary dark:focus:ring-primary dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" id="apple-pay" name="payment-method" type="radio" />
                      <label className="ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="apple-pay">Apple Pay</label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <div className="w-full lg:w-2/5">
                <div className="bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-800 rounded-xl p-6 lg:sticky lg:top-10">
                  <h2 className="text-gray-900 dark:text-white text-xl font-bold mb-6">Your Order</h2>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 pb-4 border-b border-gray-200 dark:border-gray-800">
                      <img className="w-16 h-20 object-cover rounded-lg" data-alt="A simple white t-shirt with a minimalist design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuALkduZyv33Q5rLwG5Bf5i5Z8vAoj3-8Hsr675-C6zBib7E7Xijjwkwi69lTtqxzJfF5kbG-Cw-LVbhOi6W5BGuqN4BKRQkX17fDTBmiarnbn8iq0QklVMCYUCokZ_Nvlmrc8pEgKodwCYBa5DwVfiM2lBcChJfYObVPYMay3iMQvtt6SMkp0FMdchMgIH90_A2B5LBujgbcjKe8ogn3fz8a3G4HTBPJGpTNPev07Kk7en7zQ9_65HfvVBHoNlftt0gTdJMsIUaZjDj" alt="Classic White Tee" />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 dark:text-gray-100">Classic White Tee</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Size: M / Qty: 1</p>
                      </div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">$25.00</p>
                    </div>
                    <div className="flex items-center gap-4 pb-4 border-b border-gray-200 dark:border-gray-800">
                      <img className="w-16 h-20 object-cover rounded-lg" data-alt="A stylish black t-shirt with a graphic print." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5oiRcZmOHzulFLITlU0Ss_mxtrPVEBxECaBmLF-p3nAQbFgTONaTvcDMwaUAz30EOTZbD8Ke8GRwmGK9_0Q_E8VMquQzj2ORcmY6LlUgm2b47cjkmvOQU8EJhywHR0ENGY9BK4hwDErORZlKlkYNjUYd03ofqMKUy8_RvkShDorRhuB_8poU0Ck9iF9xzkYxxXrvjAoAGBLTDepOfNSAWq5QiyH1FchT2c5a6Z7B9HuX2Q5N3nJ5czXVvYrCUv4a-VoKQYH1pt_uD" alt="Midnight Black Tee" />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 dark:text-gray-100">Midnight Black Tee</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Size: L / Qty: 1</p>
                      </div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">$25.00</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex items-end gap-2">
                      <label className="flex flex-col flex-1">
                        <p className="text-gray-800 dark:text-gray-200 text-sm font-medium leading-normal pb-2">Discount Code</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-[15px] text-base font-normal leading-normal" placeholder="Enter code" defaultValue="" />
                      </label>
                      <button className="flex items-center justify-center rounded-lg h-12 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-bold min-w-0 px-6 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors">Apply</button>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800 space-y-3">
                    <div className="flex justify-between text-gray-600 dark:text-gray-300">
                      <span>Subtotal</span>
                      <span>$50.00</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-300">
                      <span>Shipping</span>
                      <span className="font-medium text-green-600 dark:text-green-400">FREE</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-300">
                      <span>Taxes</span>
                      <span>Calculated at next step</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex justify-between items-center text-lg font-bold text-gray-900 dark:text-white">
                      <span>Total</span>
                      <span>$50.00</span>
                    </div>
                  </div>

                  <button className="mt-8 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-primary text-white gap-2 text-base font-bold leading-normal tracking-wide hover:bg-primary/90 transition-colors">
                    <span>Place Order</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="w-full border-t border-gray-200 dark:border-gray-800 mt-12 py-8 px-4 sm:px-8 md:px-16 lg:px-24">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <p>© 2024 T-Shirt Co. All rights reserved.</p>
            <div className="flex gap-4">
              <a className="hover:text-primary" href="#">Privacy Policy</a>
              <a className="hover:text-primary" href="#">Terms of Service</a>
              <a className="hover:text-primary" href="#">Returns</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

