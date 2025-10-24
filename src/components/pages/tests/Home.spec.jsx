import { render, screen } from "@testing-library/react";

jest.mock("../organisms/HeaderBar", () => () => <div data-testid="HeaderBar">Header</div>);
jest.mock("../organisms/HomeSections", () => () => <div data-testid="HomeSections">Sections</div>);
jest.mock("../organisms/CatalogArea", () => () => <div data-testid="CatalogArea">Catalog</div>);
jest.mock("../organisms/OverlayCart", () => () => <div data-testid="OverlayCart">Overlay</div>);
jest.mock("../organisms/Footer", () => () => <div data-testid="Footer">Footer</div>);

import Home from "./Home.jsx";

describe("Home (Componente principal)", () => {
  it("debería renderizar correctamente todos los organismos mockeados", () => {
    render(<Home />);
    expect(screen.getByTestId("HeaderBar")).toBeInTheDocument();
    expect(screen.getByTestId("HomeSections")).toBeInTheDocument();
    expect(screen.getByTestId("CatalogArea")).toBeInTheDocument();
    expect(screen.getByTestId("OverlayCart")).toBeInTheDocument();
    expect(screen.getByTestId("Footer")).toBeInTheDocument();
  });
});
