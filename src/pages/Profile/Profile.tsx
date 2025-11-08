import { FC } from 'react';
import { Link } from 'react-router-dom';

export const Profile: FC = () => {
  return (
    <div className="flex min-h-screen">
      {/* SideNavBar */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-background-dark/50 p-6 border-r border-gray-200 dark:border-gray-800">
        <div className="flex flex-col h-full">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User profile picture of Jane Doe" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAUoG39rMaxbOrgY2vq0TlTGG1T4Be96Bq7Ffj0xXNubU7TskNrxJN7qwznKoPBvfttB2HCb1CSg266nsl6TfZ6bx-UfQTrg5Z543GcBohFAaI2KelENM3kDg1h2G94dWw25yWMqnIthK2xvda334KpZsf1Fh64xHloSgWIYUbSQJI7kf3bNDVzMICBD2s3ZOnU0oPCNC2Z-rGITLoqHQj9bHIcuTZhYj_HHwwxWF-AROLL9cbiMzwSb-v4k1cNj0w5E5JUince80qB")'}}></div>
              <div className="flex flex-col">
                <h1 className="text-base font-medium leading-normal text-[#212121] dark:text-gray-100">Hello, Jane</h1>
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">jane.doe@email.com</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-8">
              <Link to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined text-xl">person</span>
                <p className="text-sm font-medium leading-normal">Edit Profile</p>
              </Link>
              <Link to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined text-xl">home</span>
                <p className="text-sm font-medium leading-normal">Manage Addresses</p>
              </Link>
              <Link to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary">
                <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>receipt_long</span>
                <p className="text-sm font-medium leading-normal">Order History</p>
              </Link>
              <Link to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined text-xl">favorite</span>
                <p className="text-sm font-medium leading-normal">Wishlist</p>
              </Link>
            </div>
          </div>

          <div className="mt-auto">
            <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-xl">logout</span>
              <p className="text-sm font-medium leading-normal">Logout</p>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12">
        <div className="max-w-4xl mx-auto">
          {/* PageHeading */}
          <div className="flex flex-wrap justify-between gap-4 mb-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-[#212121] dark:text-white">Order History</h1>
              <p className="text-base font-normal leading-normal text-gray-500 dark:text-gray-400">Check the status of recent orders, manage returns, and discover similar products.</p>
            </div>
          </div>

          {/* Table */}
          <div className="w-full">
            <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50">
              <div className="overflow-x-auto">
                <table className="w-full min-w-full">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Order ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Total</th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#212121] dark:text-gray-200">#3456-7890</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">October 15, 2023</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Delivered</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">$74.98</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link to="/product/1" className="text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80">View Details</Link>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#212121] dark:text-gray-200">#3456-7889</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">September 28, 2023</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Delivered</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">$37.49</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link to="/product/1" className="text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80">View Details</Link>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#212121] dark:text-gray-200">#3456-7888</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">September 12, 2023</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Delivered</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">$112.47</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link to="/product/1" className="text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80">View Details</Link>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#212121] dark:text-gray-200">#3456-7887</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">August 21, 2023</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300">Processing</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">$74.98</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link to="/product/1" className="text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80">View Details</Link>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#212121] dark:text-gray-200">#3456-7886</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">August 05, 2023</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">Shipped</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">$99.00</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link to="/product/1" className="text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80">View Details</Link>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center mt-8">
            <nav className="flex items-center gap-2">
              <a className="flex size-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800" href="#">
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </a>
              <a className="text-sm font-bold flex size-9 items-center justify-center text-white bg-primary rounded-lg" href="#">1</a>
              <a className="text-sm font-normal flex size-9 items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" href="#">2</a>
              <a className="text-sm font-normal flex size-9 items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" href="#">3</a>
              <span className="text-sm font-normal flex size-9 items-center justify-center text-gray-500 dark:text-gray-400">...</span>
              <a className="text-sm font-normal flex size-9 items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" href="#">8</a>
              <a className="text-sm font-normal flex size-9 items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" href="#">9</a>
              <a className="text-sm font-normal flex size-9 items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" href="#">10</a>
              <a className="flex size-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800" href="#">
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </a>
            </nav>
          </div>
        </div>
      </main>
    </div>
  );
};
