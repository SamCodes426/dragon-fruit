import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";

describe("Card", () => {
  it("renders its children inside the surface", () => {
    render(
      <Card data-testid="card">
        <CardTitle>Requests</CardTitle>
        <CardDescription>Up 12% this week</CardDescription>
      </Card>,
    );

    expect(screen.getByTestId("card")).toHaveClass("bg-surface");
    expect(
      screen.getByRole("heading", { level: 3, name: "Requests" }),
    ).toBeVisible();
    expect(screen.getByText("Up 12% this week")).toBeVisible();
  });

  it("merges caller classes over the defaults", () => {
    render(
      <Card data-testid="card" className="p-0">
        content
      </Card>,
    );

    const card = screen.getByTestId("card");
    expect(card).toHaveClass("p-0");
    expect(card).not.toHaveClass("p-6");
  });

  it("forwards arbitrary props to the underlying element", () => {
    render(<CardTitle id="metric-title">Latency</CardTitle>);
    expect(screen.getByText("Latency")).toHaveAttribute("id", "metric-title");
  });
});
