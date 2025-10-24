import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CatalogArea from "./CatalogArea";

const products = [
  { id: "p1", name: "Brownie 4x4", price: 2990, img: "" },
  { id: "p2", name: "Pie de Limón", price: 4990, img: "" },
];

describe("CatalogArea (Organism)", () => {
  it("debería mostrar tarjetas para los productos entregados por props", () => {
    render(<CatalogArea products={products} onAdd={() => {}} />);
    expect(screen.getByText(/brownie 4x4/i)).toBeInTheDocument();
    expect(screen.getByText(/pie de limón/i)).toBeInTheDocument();

    const addButtons = screen.getAllByRole("button", { name: /agregar|añadir|add/i });
    expect(addButtons.length).toBeGreaterThanOrEqual(2);
  });

  it("debería invocar onAdd con el producto correspondiente al presionar Agregar", async () => {
    const user = userEvent.setup();
    const onAdd = jest.fn();
    render(<CatalogArea products={products} onAdd={onAdd} />);

    const brownieBtn =
      screen.getByRole("button", { name: /agregar|añadir|add/i, exact: false });
    await user.click(brownieBtn);

    expect(onAdd).toHaveBeenCalledTimes(1);
    const arg = onAdd.mock.calls[0][0];
    expect(arg).toHaveProperty("id");
    expect(arg).toHaveProperty("name");
  });
});
