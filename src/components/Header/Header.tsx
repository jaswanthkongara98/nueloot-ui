import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../Button';
import { ThemeToggle } from '../ThemeToggle';
import Logo from '../../assets/images/nueloot-logo.png';


export const Header: FC = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-white/10 bg-background-light/80 px-10 py-4 backdrop-blur-sm dark:bg-background-dark/80">
      <div className="flex items-center gap-3">
            <img src={Logo} alt="Logo" className="h-6 w-6" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Nueloot</h2>
      </div>
      <nav className="hidden items-center gap-8 md:flex">
        {['New Arrivals', 'Men', 'Women', 'Kids', 'Accessories'].map(item => (
          <Link key={item} to={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium text-gray-600 transition-colors hover:text-primary dark:text-gray-300 dark:hover:text-primary">
            {item}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <Button className="bg-primary/10 px-4 py-2 text-sm text-primary transition-colors hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30">Sign In</Button>
        <button className="rounded-full bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30">
          <svg fill="currentColor" height="20px" viewBox="0 0 256 256" width="20px" xmlns="http://www.w3.org/2000/svg">
            <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
          </svg>
        </button>
        <button className="rounded-full bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30">
          <svg fill="currentColor" height="20px" viewBox="0 0 256 256" width="20px" xmlns="http://www.w3.org/2000/svg">
            <path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z"></path>
          </svg>
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
};