import { render, screen } from "@testing-library/react";
import ProductCard from "./ProductCard";

test("renders product name", () => {
  const product = { name: "Phone", price: 20000 };
  render(<ProductCard product={product} />);
  expect(screen.getByText("Phone")).toBeInTheDocument();
});