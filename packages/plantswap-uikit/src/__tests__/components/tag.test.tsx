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

// Tag used to drop variant, scale and outline on the way to StyledTag, which left every
// tag with white text on a transparent background. Each prop is pinned to the styles it
// is meant to produce so the regression cannot come back unnoticed.
it("applies the variant background color", () => {
  const { container } = renderWithTheme(<Tag variant="failure">Core</Tag>);
  expect(container.firstChild).toHaveStyleRule("background-color", "#AC2C2C");
});

it("applies the scale styles", () => {
  const { container } = renderWithTheme(<Tag scale="sm">Core</Tag>);
  expect(container.firstChild).toHaveStyleRule("height", "24px");
  expect(container.firstChild).toHaveStyleRule("font-size", "12px");
});

it("applies the outline styles", () => {
  const { container } = renderWithTheme(
    <Tag variant="success" outline>
      Core
    </Tag>,
  );
  expect(container.firstChild).toHaveStyleRule("background", "transparent");
  expect(container.firstChild).toHaveStyleRule("border", "2px solid #399349");
  expect(container.firstChild).toHaveStyleRule("color", "#399349");
});
