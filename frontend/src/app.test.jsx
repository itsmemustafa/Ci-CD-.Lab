// @vitest-environment jsdom

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

describe("Frontend", () => {
  it("renders the application title", () => {
    render(<App />);

    expect(
      screen.getByText("CI/CD Fullstack Lab")
    ).toBeInTheDocument();
  });

  it("renders the backend button", () => {
    render(<App />);

    expect(
      screen.getByRole("button", {
        name: "Contact Backend",
      })
    ).toBeInTheDocument();
  });
});