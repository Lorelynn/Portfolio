import React from 'react';

function BurgerMenu({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      {...props}
    >
      <rect
        x="1.66699"
        y="3.33331"
        width="16.6667"
        height="2.66667"
        rx="1.33333"
        fill="currentColor"
      />
      <rect
        x="1.66699"
        y="8.66669"
        width="11.7647"
        height="2.66667"
        rx="1.33333"
        fill="currentColor"
      />
      <rect
        x="1.66699"
        y="14"
        width="16.6667"
        height="2.66667"
        rx="1.33333"
        fill="currentColor"
      />
    </svg>
  );
}

export default BurgerMenu;
