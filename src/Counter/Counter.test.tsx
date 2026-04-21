// @vitest-environment jsdom
import Counter from "./Counter";
import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react';
import { setupUserEvent } from "./setupUserEvent";

afterEach(() => {
    cleanup();
});

describe("Counter ", () => {
    test("it should render the Counter component", () => {
        const { getByTestId } = render(<Counter />);
        const currentCount = getByTestId('Counter-Value');
        expect(currentCount.textContent).toBe("0");
    });
    test("it should increment when the increment button is pressed", () => {
        const { getByTestId, getByRole } = render(<Counter />);
        // Get the HTML components
        const currentCount: HTMLElement = getByTestId("Counter-Value");
        const incrementButton: HTMLElement = getByRole("button", { name: "Increment" });
        // Assertions and actions
        expect(currentCount.textContent).toBe("0");
        fireEvent.click(incrementButton);
        expect(currentCount.textContent).toBe("1");
    });
    test("it should reset count after incrementing the count", async () => {
        const { user, getByTestId, getByRole } = setupUserEvent(<Counter />);
        // Get the HTML components
        const currentCount: HTMLElement = getByTestId("Counter-Value");
        const incrementButton: HTMLElement = getByRole("button", { name: "Increment" });
        const resetButton: HTMLElement = getByRole("button", { name: "Reset" });
        // Assertions and actions
        expect(currentCount.textContent).toBe("0");
        await user.click(incrementButton);
        expect(currentCount.textContent).toBe("1");
        await user.click(resetButton);
        expect(currentCount.textContent).toBe("0");
    });
});