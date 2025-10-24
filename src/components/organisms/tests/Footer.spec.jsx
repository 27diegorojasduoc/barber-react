import { render, screen, within } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer (Organism)", () => {
  it("debería renderizar un landmark de 'contentinfo' y contener enlaces útiles", () => {
    render(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();

    const links = within(footer).getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(3);

    const maybeBrand =
      within(footer).queryByText(/mil\s*sabores/i) ||
      within(footer).queryByText(/50\s*años|tradición|calidad/i);
    expect(maybeBrand).toBeTruthy();
  });
});
