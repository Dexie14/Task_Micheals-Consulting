import type { SVGProps } from "react";

export const PlusIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.00004 5.33331V10.6666M5.33337 7.99998H10.6667M14.6667 7.99998C14.6667 11.6819 11.6819 14.6666 8.00004 14.6666C4.31814 14.6666 1.33337 11.6819 1.33337 7.99998C1.33337 4.31808 4.31814 1.33331 8.00004 1.33331C11.6819 1.33331 14.6667 4.31808 14.6667 7.99998Z"
      stroke="white"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export const DateIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8 2V5"
      stroke="#00060C"
      stroke-width="1.5"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M16 2V5"
      stroke="#00060C"
      stroke-width="1.5"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      opacity="0.4"
      d="M3.5 9.08997H20.5"
      stroke="#00060C"
      stroke-width="1.5"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z"
      stroke="#00060C"
      stroke-width="1.5"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      opacity="0.4"
      d="M15.6947 13.7H15.7037"
      stroke="#00060C"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      opacity="0.4"
      d="M15.6947 16.7H15.7037"
      stroke="#00060C"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      opacity="0.4"
      d="M11.9955 13.7H12.0045"
      stroke="#00060C"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      opacity="0.4"
      d="M11.9955 16.7H12.0045"
      stroke="#00060C"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      opacity="0.4"
      d="M8.29431 13.7H8.30329"
      stroke="#00060C"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      opacity="0.4"
      d="M8.29443 16.7H8.30342"
      stroke="#00060C"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export const HidePassword = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="20"
      height="16"
      viewBox="0 0 20 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M1.66668 1.39232L2.73334 0.333984L16.6667 14.2673L15.6083 15.334L13.0417 12.7673C12.0833 13.084 11.0667 13.2507 10 13.2507C5.83334 13.2507 2.27501 10.659 0.833344 7.00065C1.40834 5.53398 2.32501 4.24232 3.49168 3.21732L1.66668 1.39232ZM10 4.50065C10.6631 4.50065 11.2989 4.76404 11.7678 5.23288C12.2366 5.70172 12.5 6.33761 12.5 7.00065C12.5004 7.28446 12.4525 7.56626 12.3583 7.83398L9.16668 4.64232C9.4344 4.54814 9.7162 4.50023 10 4.50065ZM10 0.750651C14.1667 0.750651 17.725 3.34232 19.1667 7.00065C18.4866 8.72832 17.3308 10.2279 15.8333 11.3257L14.65 10.134C15.8024 9.3368 16.7318 8.2582 17.35 7.00065C16.6763 5.6256 15.6304 4.46713 14.3311 3.65691C13.0318 2.84668 11.5312 2.41722 10 2.41732C9.09168 2.41732 8.20001 2.56732 7.36668 2.83398L6.08334 1.55898C7.28334 1.04232 8.60834 0.750651 10 0.750651ZM2.65001 7.00065C3.32371 8.3757 4.36965 9.53418 5.66895 10.3444C6.96825 11.1546 8.46879 11.5841 10 11.584C10.575 11.584 11.1417 11.5257 11.6667 11.409L9.76668 9.50065C9.18681 9.4385 8.6457 9.17971 8.23332 8.76734C7.82095 8.35496 7.56216 7.81385 7.50001 7.23398L4.66668 4.39232C3.84168 5.10065 3.15001 5.98398 2.65001 7.00065Z"
        fill="#96989C"
      />
    </svg>
  );
};

export const TogglePassword = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M10.0002 7.5C10.6632 7.5 11.2991 7.76339 11.7679 8.23223C12.2368 8.70107 12.5002 9.33696 12.5002 10C12.5002 10.663 12.2368 11.2989 11.7679 11.7678C11.2991 12.2366 10.6632 12.5 10.0002 12.5C9.33712 12.5 8.70124 12.2366 8.23239 11.7678C7.76355 11.2989 7.50016 10.663 7.50016 10C7.50016 9.33696 7.76355 8.70107 8.23239 8.23223C8.70124 7.76339 9.33712 7.5 10.0002 7.5ZM10.0002 3.75C14.1668 3.75 17.7252 6.34167 19.1668 10C17.7252 13.6583 14.1668 16.25 10.0002 16.25C5.8335 16.25 2.27516 13.6583 0.833496 10C2.27516 6.34167 5.8335 3.75 10.0002 3.75ZM2.65016 10C3.32371 11.3753 4.36958 12.534 5.66889 13.3444C6.96821 14.1548 8.46883 14.5844 10.0002 14.5844C11.5315 14.5844 13.0321 14.1548 14.3314 13.3444C15.6307 12.534 16.6766 11.3753 17.3502 10C16.6766 8.62474 15.6307 7.46604 14.3314 6.65562C13.0321 5.8452 11.5315 5.41557 10.0002 5.41557C8.46883 5.41557 6.96821 5.8452 5.66889 6.65562C4.36958 7.46604 3.32371 8.62474 2.65016 10Z"
        fill="#96989C"
      />
    </svg>
  );
};
