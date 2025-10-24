import { render } from "@testing-library/react";
import HomeSections from "./HomeSections";

describe("HomeSections (Organism)", () => {
  it("debería renderizar al menos una section y un heading", () => {
    const { container } = render(<HomeSections />);

    const sections = container.querySelectorAll("section");
    expect(sections.length).toBeGreaterThanOrEqual(1);

    const headings = container.querySelectorAll("h1, h2, h3, h4, [role='heading']");
    expect(headings.length).toBeGreaterThanOrEqual(1);
  });
});
