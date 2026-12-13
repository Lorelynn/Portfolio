import React from 'react';

function Profile({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 800 800"
      fill="none"
      className={className}
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M400 67a333 333 0 1 0 0 666a333 333 0 1 0 0-666ZM400 166.5a100 100 0 1 0 0 200a100 100 0 1 0 0-200ZM183 553C226 474 286 433 360 433H440C514 433 574 474 617 553C565 625 490 667 400 667C310 667 235 625 183 553Z"
      />
    </svg>
  );
}

export default Profile;
