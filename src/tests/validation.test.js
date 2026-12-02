import { expect, test } from "vitest";
import { isValidDate, validateTodoDetails } from "@/lib/validation";

test("isValidDate accepts a real date", () => {
  expect(isValidDate("2026-11-24")).toBe(true);
});

test("isValidDate rejects a date that does not exist", () => {
  expect(isValidDate("2026-02-31")).toBe(false);
});

test("isValidDate rejects the wrong format", () => {
  expect(isValidDate("24-11-2026")).toBe(false);
});

test("validateTodoDetails returns trimmed values for valid input", () => {
  const result = validateTodoDetails({
    title: "  Buy milk  ",
    description: "Two liters",
    scheduledDate: "2026-12-01",
  });

  expect(result).toEqual({
    value: {
      title: "Buy milk",
      description: "Two liters",
      scheduledDate: "2026-12-01",
    },
  });
});

test("validateTodoDetails defaults a missing description and date", () => {
  const result = validateTodoDetails({ title: "Buy milk" });

  expect(result.value.description).toBe("");
  expect(result.value.scheduledDate).toBeNull();
});

test("validateTodoDetails rejects an empty title", () => {
  expect(validateTodoDetails({ title: "   " }).error).toMatch(/title/i);
});

test("validateTodoDetails rejects an invalid date", () => {
  expect(
    validateTodoDetails({ title: "Buy milk", scheduledDate: "2026-02-31" })
      .error,
  ).toMatch(/date/i);
});
