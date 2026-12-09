// @vitest-environment jsdom

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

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