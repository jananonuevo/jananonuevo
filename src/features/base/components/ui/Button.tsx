import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline';
    children: React.ReactNode;
}

export function Button({ variant = 'outline', children, className = '', ...props }: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-lg text-sm px-5 py-2.5 text-center focus:ring-4 focus:outline-none transition-all duration-200 cursor-pointer active:scale-[0.98]";
    const variants = {
        primary: "text-white bg-gray-900 border border-gray-900 hover:bg-gray-800 hover:border-gray-800 focus:ring-gray-300 shadow-sm",
        outline: "text-gray-900 bg-transparent hover:text-white border border-gray-300 hover:border-gray-900 hover:bg-gray-900 focus:ring-gray-200"
    };

    return (
        <button 
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
