import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ScrapbookScene from "@/scenes/ScrapbookScene";

afterEach(cleanup);

describe("Scrapbook exploration", () => {
  it("turns pages and stops at both ends", () => {
    render(<ScrapbookScene onBack={() => {}} />);
    const previous = screen.getByRole("button", { name: "Previous page" });
    const next = screen.getByRole("button", { name: "Next page" });
    expect(previous).toBeDisabled();
    fireEvent.click(next);
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();
    fireEvent.click(next);
    expect(next).toBeDisabled();
    fireEvent.click(previous);
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();
  });

  it("returns to the living room", () => {
    const onBack = vi.fn();
    render(<ScrapbookScene onBack={onBack} />);
    fireEvent.click(screen.getByRole("button", { name: "Back to the room" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});