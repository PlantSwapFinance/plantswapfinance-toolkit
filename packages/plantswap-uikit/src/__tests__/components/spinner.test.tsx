import React from "react";
import { renderWithTheme } from "../../testHelpers";
import { Spinner } from "../../components/Spinner";

it("renders correctly", () => {
  const { asFragment } = renderWithTheme(<Spinner />);
  expect(asFragment()).toMatchInlineSnapshot(`
   <DocumentFragment>
     .c0 {
     position: relative;
     display: inline-flex;
     align-items: center;
     justify-content: center;
     width: 56px;
     height: 56px;
   }

   .c1 {
     position: absolute;
     inset: 18%;
     border-radius: 50%;
     background: radial-gradient(circle, #399349 0%, transparent 70%);
     animation: k0 2.4s ease-in-out infinite;
   }

   .c2 {
     position: absolute;
     inset: 0;
     border-radius: 50%;
     box-shadow: inset 0 0 0 max(1px, 3%) #d7caec;
     opacity: 0.6;
   }

   .c3 {
     position: absolute;
     inset: 16%;
     border-radius: 50%;
     box-shadow: inset 0 0 0 max(1px, 3%) #d7caec;
     opacity: 0.6;
   }

   .c4 {
     position: absolute;
     inset: 0;
     animation: k1 1.5s linear infinite;
   }

   .c7 {
     position: absolute;
     inset: 16%;
     animation: k2 2.2s linear infinite;
   }

   .c5 {
     position: absolute;
     inset: 0;
     border-radius: 50%;
     background: conic-gradient(     from 0deg,     transparent 110deg,     rgba(57, 147, 73, 0.3) 272.5deg,     #47B85B 360deg   );
     -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - max(2px, 7%)), #000 calc(100% - max(2px, 7%)));
     mask: radial-gradient(farthest-side, transparent calc(100% - max(2px, 7%)), #000 calc(100% - max(2px, 7%)));
   }

   .c8 {
     position: absolute;
     inset: 0;
     border-radius: 50%;
     background: conic-gradient(     from 0deg,     transparent 240deg,     rgba(255, 203, 92, 0.25) 318deg,     #FFCB5C 360deg   );
     -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - max(2px, 7%)), #000 calc(100% - max(2px, 7%)));
     mask: radial-gradient(farthest-side, transparent calc(100% - max(2px, 7%)), #000 calc(100% - max(2px, 7%)));
   }

   .c6 {
     position: absolute;
     top: 0;
     left: 50%;
     width: max(4px, 9%);
     aspect-ratio: 1;
     border-radius: 50%;
     background: #47B85B;
     box-shadow: 0 0 8px 1px #47B85B;
     transform: translate(-50%, 0);
   }

   .c9 {
     position: absolute;
     top: 0;
     left: 50%;
     width: max(4px, 9%);
     aspect-ratio: 1;
     border-radius: 50%;
     background: #FFCB5C;
     box-shadow: 0 0 8px 1px #FFCB5C;
     transform: translate(-50%, 0);
   }

   .c10 {
     position: relative;
     transform-origin: 50% 100%;
     animation: k3 2.4s ease-in-out infinite;
   }

   @media (prefers-reduced-motion: reduce) {
     .c1 {
       animation-duration: 6s;
     }
   }

   @media (prefers-reduced-motion: reduce) {
     .c4 {
       animation-duration: 6s;
     }
   }

   @media (prefers-reduced-motion: reduce) {
     .c7 {
       animation-duration: 6s;
     }
   }

   @media (prefers-reduced-motion: reduce) {
     .c10 {
       animation-duration: 6s;
     }
   }

   @keyframes k1 {
     to {
       transform: rotate(360deg);
     }
   }

   @keyframes k2 {
     to {
       transform: rotate(-360deg);
     }
   }

   @keyframes k0 {
     0%, 100% {
       transform: scale(0.85);
       opacity: 0.35;
     }

     50% {
       transform: scale(1.05);
       opacity: 0.8;
     }
   }

   @keyframes k3 {
     0% {
       transform: scale(0.55) translateY(8%);
       opacity: 0;
     }

     45%, 70% {
       transform: scale(1) translateY(0);
       opacity: 1;
     }

     100% {
       transform: scale(1.06) translateY(-2%);
       opacity: 0;
     }
   }

   <div
       aria-label="Loading"
       class="c0"
       role="status"
     >
       <div
         class="c1"
       />
       <div
         class="c2"
       />
       <div
         class="c3"
       />
       <div
         class="c4"
       >
         <div
           class="c5"
         />
         <div
           class="c6"
         />
       </div>
       <div
         class="c7"
       >
         <div
           class="c8"
         />
         <div
           class="c9"
         />
       </div>
       <svg
         class="c10"
         viewBox="0 0 512 512"
         width="19.040000000000003px"
       >
         <path
           d="M288.045 319.301s-27.017-178.616 182.067-178.616c0 0-1.175 86.102-46.985 130.87-45.811 44.769-135.082 47.746-135.082 47.746z"
           fill="#47B85B"
         />
         <path
           d="M470.112 140.685s-1.175 86.216-46.985 130.87c-45.81 44.654-135.082 47.746-135.082 47.746 39.585-69.958 92.913-117.589 131.323-146.442 22.553-16.946 50.744-32.174 50.744-32.174z"
           fill="#399349"
         />
         <path
           d="M226.964 229.993S253.981 51.377 44.897 51.377c0 0 1.175 86.102 46.985 130.871 45.811 44.768 135.082 47.745 135.082 47.745z"
           fill="#47B85B"
         />
         <path
           d="M226.964 229.993s-89.389-3.091-135.082-47.745C46.072 137.594 44.897 51.377 44.897 51.377s39.937 22.098 55.795 32.975c44.283 30.571 102.897 80.606 126.272 145.641z"
           fill="#399349"
         />
         <path
           d="M263.378 512l-11.747-.572c.118-1.718 8.928-170.716-30.187-279.489-22.788-63.546-80.11-112.665-124.159-142.778l6.696-9.389c45.458 31.029 104.659 81.98 128.504 148.389 39.937 110.833 31.01 282.122 30.893 283.839z"
           fill="#2B6E37"
         />
         <path
           d="M86.408 106.364l52.506 1.177-.271 11.45-52.505-1.177.27-11.45zM178.134 111.893l5.352 38.011-11.641 1.558-5.352-38.012 11.641-1.557zM150.072 171.002l48.747.238-.059 11.449-48.747-.237.059-11.45zM260.089 380.099l-10.219-5.61c10.336-18.091 21.378-37.556 33.007-58.051 40.407-71.217 94.557-119.878 132.967-148.159l7.048 9.16c-37.471 27.593-90.329 75.11-129.679 144.61-11.629 20.495-22.788 39.959-33.124 58.05z"
           fill="#2B6E37"
         />
         <path
           d="M436.645 194.791l.987 11.415-57.033 4.684-.987-11.415 57.033-4.684zM350.568 201.42l5.452 31.949-11.582 1.878-5.452-31.949 11.582-1.878zM384.953 256.52l.963 11.415-62.771 5.032-.964-11.415 62.772-5.032z"
           fill="#2B6E37"
         />
         <path
           d="M202.649 233.428c-29.013-4.008-82.458-15.343-114.996-47.173-46.867-45.799-48.63-131.214-48.63-134.763 0-1.489.588-2.977 1.645-4.122 1.058-1.145 2.702-1.718 4.23-1.718 67.893 0 118.636 18.549 150.939 54.959 47.807 54.043 37.47 127.092 37 130.183l-11.628-1.717 5.755.801-5.755-.801c.117-.687 9.984-71.103-34.3-121.138-29.013-32.632-74.706-49.692-135.904-50.837 1.292 19.808 8.222 85.071 44.988 121.024 30.071 29.425 80.815 40.074 108.301 43.852l-1.645 11.45zM288.045 325.026c-2.937 0-5.403-2.061-5.756-4.924-.47-3.091-10.924-76.14 37.001-130.183 32.185-36.41 82.929-54.959 150.822-54.959 1.527 0 3.054.572 4.229 1.717 1.174 1.145 1.762 2.519 1.644 4.122 0 3.664-1.762 88.965-48.747 134.764-46.867 45.799-135.317 49.348-139.076 49.463h-.117zM464.004 146.41c-61.198 1.03-106.774 18.205-135.787 50.837-37.353 42.02-36.178 98.582-34.886 115.871 19.851-1.488 88.449-9.389 125.685-45.685 36.766-35.837 43.696-101.101 44.988-121.023z"
           fill="#4D2419"
         />
         <path
           d="M263.378 512l-11.747-.572c.118-1.718 8.928-170.716-30.187-279.489-22.788-63.546-80.11-112.665-124.159-142.778l6.696-9.389c45.458 31.029 104.659 81.98 128.504 148.389 39.937 110.833 31.01 282.122 30.893 283.839z"
           fill="#4D2419"
         />
         <path
           d="M86.408 106.364l52.506 1.177-.271 11.45-52.505-1.177.27-11.45zM178.134 111.893l5.352 38.011-11.641 1.558-5.352-38.012 11.641-1.557zM150.072 171.002l48.747.238-.059 11.449-48.747-.237.059-11.45zM260.089 380.099l-10.219-5.61c10.336-18.091 21.378-37.556 33.007-58.051 40.407-71.217 94.557-119.878 132.967-148.159l7.048 9.16c-37.471 27.593-90.329 75.11-129.679 144.61-11.629 20.495-22.788 39.959-33.124 58.05z"
           fill="#4D2419"
         />
         <path
           d="M436.645 194.791l.987 11.415-57.033 4.684-.987-11.415 57.033-4.684zM350.568 201.42l5.452 31.949-11.582 1.878-5.452-31.949 11.582-1.878zM384.953 256.52l.963 11.415-62.771 5.032-.964-11.415 62.772-5.032z"
           fill="#4D2419"
         />
       </svg>
     </div>
   </DocumentFragment>
  `);
});
