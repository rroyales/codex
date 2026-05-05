/**
 * @vitest-environment jsdom
 */
import "@testing-library/jest-dom/vitest"
import { render, screen, act } from "@testing-library/react";
//import "@testing-library/jest-dom/vitest"
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
//import "@testing-library/jest-dom";
//@testing-library/jest-dom/vitest
//import { act } from "react";
//import { act } from @testing-library/react
import TestTimeout from "./TestTimeout";

describe("TestTimeout", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("renders initial message", () => {
    render(<TestTimeout value="test" />);
    expect(screen.getByText("message...")).toBeInTheDocument();
  });

  it("updates message after 2 seconds", () => {
    render(<TestTimeout value="test" />);

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(screen.getByText("run after 2 seconds")).toBeInTheDocument();
  });

  it("logs the value prop after timeout", () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    render(<TestTimeout value="hello" />);

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(consoleSpy).toHaveBeenCalledWith("hello");
  });
});
