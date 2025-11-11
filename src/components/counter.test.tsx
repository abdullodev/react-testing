import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./counter";

// Optional: Group related tests
describe("Counter", () => {
  // Reset state before each test
  beforeEach(() => {
    render(<Counter initialCount={0} />);
  });

  test("renders initial count of 0", () => {
    expect(screen.getByRole("heading", { name: "0" })).toBeInTheDocument();
  });

  test("increments counter when Increment button is clicked", () => {
    const incrementButton = screen.getByRole("button", { name: "Increment" });

    fireEvent.click(incrementButton);
    expect(screen.getByRole("heading", { name: "1" })).toBeInTheDocument();

    fireEvent.click(incrementButton);
    expect(screen.getByRole("heading", { name: "2" })).toBeInTheDocument();
  });

  test("decrements counter when Decrement button is clicked", () => {
    const incrementButton = screen.getByRole("button", { name: "Increment" });
    const decrementButton = screen.getByRole("button", { name: "Decrement" });

    fireEvent.click(incrementButton); // Go to 1
    fireEvent.click(incrementButton); // Go to 2
    fireEvent.click(decrementButton); // Go to 1
    fireEvent.click(decrementButton); // Go to 0

    expect(screen.getByRole("heading", { name: "0" })).toBeInTheDocument();
  });

  test("resets counter to initial value when Reset is clicked", () => {
    const incrementButton = screen.getByRole("button", { name: "Increment" });
    const resetButton = screen.getByRole("button", { name: "Reset" });

    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton); // Now at 2

    fireEvent.click(resetButton);

    expect(screen.getByRole("heading", { name: "0" })).toBeInTheDocument();
  });

  test("works with different initial count", () => {
    // Unmount previous render
    render(<Counter initialCount={5} />);

    expect(screen.getByRole("heading", { name: "5" })).toBeInTheDocument();
  });
});
