import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, test } from "vitest";
import "@testing-library/jest-dom";
import Calendar from "./Calendar";

const mockDate = new Date("2025-11-15");

describe("Calendar Component", () => {
  test("renders the current month and year in header", () => {
    render(<Calendar date={mockDate} />);
    expect(screen.getByText("November 2025")).toBeInTheDocument();
  });

  test("renders all day names", () => {
    render(<Calendar date={mockDate} />);
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    dayNames.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  test("renders correct number of days for the month", () => {
    render(<Calendar date={mockDate} />);
    const daysInMonth = 30;
    for (let i = 1; i <= daysInMonth; i++) {
      expect(screen.getByText(`${i}`)).toBeInTheDocument();
    }
  });

  test("previous month button changes the month", () => {
    render(<Calendar date={mockDate} />);
    const prevBtn = screen.getByText("<");
    fireEvent.click(prevBtn);
    expect(screen.getByText("October 2025")).toBeInTheDocument();
  });

  test("next month button changes the month", () => {
    render(<Calendar date={mockDate} />);
    const nextBtn = screen.getByText(">");
    fireEvent.click(nextBtn);
    expect(screen.getByText("December 2025")).toBeInTheDocument();
  });

  test("clicking a date highlights it", () => {
    render(<Calendar date={mockDate} />);
    const date5 = screen.getByText("5");
    fireEvent.click(date5);
    expect(date5).toHaveClass("selected");
  });

  test("clicking the same date again deselects it", () => {
    render(<Calendar date={mockDate} />);
    const date5 = screen.getByText("5");
    fireEvent.click(date5);
    fireEvent.click(date5);
    expect(date5).not.toHaveClass("selected");
  });

  test("today's date is highlighted", () => {
    render(<Calendar date={mockDate} />);
    const today = screen.getByText(`${mockDate.getDate()}`);
    expect(today).toHaveClass("selected");
  });
});
