import { render, screen } from "@testing-library/react";
import CatalogPage from "./CatalogPage.jsx";

describe("CatalogPage", () => {
  it("debería mostrar el título, los filtros y 6 productos de ejemplo", () => {
    render(<CatalogPage />);

    expect(screen.getByRole("heading", { name: /catálogo/i })).toBeInTheDocument();

    expect(screen.getByPlaceholderText(/buscar/i)).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();

    const productos = screen.getAllByText(/producto/i);
    expect(productos).toHaveLength(6);

    const botones = screen.getAllByRole("button", { name: /ver/i });
    expect(botones.length).toBeGreaterThanOrEqual(6);
  });
});
