import { render, screen } from "@testing-library/react";
import CartPage from "./CartPage.jsx";

describe("CartPage", () => {
  it("debería mostrar el título 'Carrito' y el mensaje de carrito vacío", () => {
    render(<CartPage />);
    expect(screen.getByRole("heading", { name: /carrito/i })).toBeInTheDocument();
    expect(screen.getByText(/sin productos/i)).toBeInTheDocument();
  });
});
