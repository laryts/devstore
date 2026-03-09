/**
 * Component test for ErrorState: title, description, primary action are rendered
 * and the primary action is pressable.
 */

jest.mock("@expo/vector-icons", () => ({
  Ionicons: "Ionicons",
}));

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { ErrorState } from "../ErrorState";

describe("ErrorState", () => {
  it("renders title and description", () => {
    render(
      <ErrorState
        title="Something failed"
        description="Please try again later."
      />,
    );
    expect(screen.getByText("Something failed")).toBeTruthy();
    expect(screen.getByText("Please try again later.")).toBeTruthy();
  });

  it("renders primary action button and calls onPress when pressed", () => {
    const onPress = jest.fn();
    render(
      <ErrorState
        title="Error"
        description="Details."
        primaryAction={{ label: "Try Again", onPress }}
      />,
    );
    const button = screen.getByRole("button", { name: "Try Again" });
    expect(button).toBeTruthy();
    fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("uses default title when kind is default and title not provided", () => {
    render(<ErrorState description="Custom description." />);
    expect(screen.getByText("Something went wrong")).toBeTruthy();
    expect(screen.getByText("Custom description.")).toBeTruthy();
  });

  it("renders errorCode when provided", () => {
    render(
      <ErrorState
        title="Error"
        description="Details."
        errorCode="ERR_001"
      />,
    );
    expect(screen.getByText("ERR_001")).toBeTruthy();
  });
});
