import { SVGProps } from "@/lib/types/props";

const CircleCrossIcon = (props: SVGProps) => {
  return (
    // <!-- Icon from Solar by 480 Design - https://creativecommons.org/licenses/by/4.0/ -->
    // <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="m14.5 9.5l-5 5m0-5l5 5" /></g></svg>

    // <!-- Icon from Huge Icons by Hugeicons - undefined -->
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" {...props}><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10s10-4.477 10-10m-7 3L9 9m0 6l6-6" /></svg>
  );
};

export default CircleCrossIcon;
