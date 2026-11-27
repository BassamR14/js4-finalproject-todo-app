import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import AuthSwitcher from "@/components/AuthSwitcher";

//vi.mock is needed because LoginForm uses useRouter. This lets the test load a fake version.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

test("toggles between login and registration", async () => {
  //userEvent simulates what a real user does(moving, clicking, etc). setup() creates an object that keeps its own state & has its own methods.
  const user = userEvent.setup();
  render(<AuthSwitcher />);

  expect(screen.getByRole("heading", { name: "Log In" })).toBeInTheDocument();

  //userEvents are async, so await is needed.
  await user.click(screen.getByRole("button", { name: /create one here/i }));

  expect(screen.getByRole("heading", { name: "Register" })).toBeInTheDocument();
});
