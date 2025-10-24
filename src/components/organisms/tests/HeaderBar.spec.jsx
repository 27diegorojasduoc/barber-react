import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HeaderBar from "./HeaderBar";

describe("HeaderBar (Organism)", () => {
  it("debería renderizar la barra de navegación y la marca del sitio", () => {
    render(<HeaderBar count={0} onOpen={() => {}} />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();

    const maybeBrand =
      screen.queryByText(/mil\s*sabores/i) ||
      screen.queryByRole("heading", { name: /mil\s*sabores/i });
    expect(maybeBrand).toBeTruthy();
  });

  it("debería invocar onOpen al hacer click en el botón de carrito y mostrar el contador", async () => {
    const user = userEvent.setup();
    const onOpen = jest.fn();
    render(<HeaderBar count={3} onOpen={onOpen} />);

    const cartBtn =
      screen.queryByRole("button", { name: /carrito|cart|bolsa/i }) ||
      screen.getAllByRole("button")[0]; 

    expect(cartBtn).toBeInTheDocument();

    const hasCount = within(cartBtn).queryByText("3") || screen.queryByText("3");
    expect(hasCount).toBeTruthy();

    await user.click(cartBtn);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
