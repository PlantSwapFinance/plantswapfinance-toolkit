import React from "react";
import { renderWithTheme } from "../../testHelpers";
import Tag from "../../components/Tag/Tag";

it("renders correctly", () => {
  const { asFragment } = renderWithTheme(<Tag>Core</Tag>);
  expect(asFragment()).toMatchInlineSnapshot(`
   <DocumentFragment>
     .c0 {
     align-items: center;
     border-radius: 16px;
     color: #ffffff;
     display: inline-flex;
     font-weight: 600;
     white-space: nowrap;
     height: 28px;
     padding: 0 12px;
     font-size: 14px;
     background-color: #2B6E37;
   }

   .c0>svg {
     fill: currentColor;
   }

   <div
       class="c0"
       scale="md"
     >
       Core
     </div>
   </DocumentFragment>
  `);
});
