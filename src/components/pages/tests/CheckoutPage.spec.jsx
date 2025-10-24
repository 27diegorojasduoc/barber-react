import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

let mockItems = [];
jest.mock("../context/CartContext.jsx", () => ({
  useCart: () => ({ items: mockItems })
}));

let navigateMock;
jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => (navigateMock ??= jest.fn())
  };
});

import CheckoutPage from "./CheckoutPage.jsx";

describe("CheckoutPage", () => {
  beforeEach(() => {
    mockItems = [];
    if (navigateMock) navigateMock.mockReset();
  });

  it("debería redirigir si el carrito está vacío", () => {
    mockItems = []; 

    render(
      <MemoryRouter initialEntries={["/checkout"]}>
        <CheckoutPage />
      </MemoryRouter>
    );

    expect(navigateMock).toHaveBeenCalled();
    const dest = navigateMock.mock.calls[0][0];
    expect(String(dest)).toMatch(/cart/i); 
  });

  it("no debería redirigir y debería mostrar el flujo de pago si hay items", () => {
    mockItems = [{ id: "p1", name: "Torta", price: 5000, qty: 1 }];

    render(
      <MemoryRouter initialEntries={["/checkout"]}>
        <CheckoutPage />
      </MemoryRouter>
    );

    expect(navigateMock).not.toHaveBeenCalled();

    const heading =
      screen.queryByRole("heading", { name: /checkout|pago|m[eé]todo/i }) ||
      screen.queryByText(/checkout|pago|m[eé]todo/i);
    expect(heading).toBeTruthy();
  });
});
