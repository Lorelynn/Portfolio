import * as React from "react";

function RemoveCircle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={23} height={24} fill="none" {...props}>
      <path
        d="M11.423 22.75C5.75 22.75 1.121 17.93 1.121 12S5.75 1.25 11.423 1.25 21.725 6.07 21.725 12s-4.619 10.75-10.302 10.75zm0-20C6.536 2.75 2.56 6.9 2.56 12s3.977 9.25 8.864 9.25c4.888 0 8.865-4.15 8.865-9.25s-3.977-9.25-8.865-9.25z"
        fill="#BE4848"
      />
      <path
        d="M15.257 12.75H7.59c-.393 0-.719-.34-.719-.75s.326-.75.719-.75h7.667c.392 0 .718.34.718.75s-.316.75-.718.75z"
        fill="#BE4848"
      />
    </svg>
  );
}

const MemoRemoveCircle = React.memo(RemoveCircle);
export default MemoRemoveCircle;
