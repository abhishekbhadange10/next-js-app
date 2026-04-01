/**
 * @jest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import Page from "./page";

describe("Home Page", () => {
  it("renders main dashboard heading", () => {
    render(<Page />);
    
    expect(
      screen.getByRole("heading", { name: /demo dashboard/i })
    ).toBeInTheDocument();
  });

  it("renders navigation buttons", () => {
    render(<Page />);
    
    expect(
      screen.getByRole("button", { name: /go to counter/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /about page/i })
    ).toBeInTheDocument();
  });

  it("renders features section", () => {
    render(<Page />);
    
    expect(
      screen.getByText(/app router based navigation/i)
    ).toBeInTheDocument();
  });
});