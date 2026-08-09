import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("defaults to type=button so it never submits a form by accident", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("applies variant and size classes", () => {
    render(
      <Button variant="accent" size="lg">
        Order
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Order" });
    expect(button).toHaveClass("bg-accent");
    expect(button).toHaveClass("h-13");
  });

  it("lets a caller override conflicting classes", () => {
    render(<Button className="h-20">Tall</Button>);
    const button = screen.getByRole("button", { name: "Tall" });
    expect(button).toHaveClass("h-20");
    expect(button).not.toHaveClass("h-11");
  });

  it("fires onClick and stays inert when disabled", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    const { rerender } = render(<Button onClick={onClick}>Go</Button>);
    await user.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button onClick={onClick} disabled>
        Go
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
