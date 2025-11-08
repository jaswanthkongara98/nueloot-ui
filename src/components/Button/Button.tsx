import { FC, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export const Button: FC<ButtonProps> = ({ children, className = "", onClick }) => {
  const baseClasses = "rounded-full px-8 py-3 text-base font-bold transition";
  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {children}
    </button>
  );
};
