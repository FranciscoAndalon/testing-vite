import { render } from '@testing-library/react';
import Counter from '../Counter/Counter';
import { getNumber } from './mocks';
import {describe, expect, test, vi } from "vitest";


describe ("testing mocks", () => {
    test('getNumber should have been called', () => {
        const getNumber = vi.fn(() => 5000);
        const number = getNumber();
        expect(number).toBe(5000);
        expect(getNumber).toHaveBeenCalled();
        expect(getNumber).toHaveReturnedWith(5000);
    });
    test('should call getNumber in Counter', () => {
        render(<Counter />);
        const number = getNumber();
        expect(getNumber).toHaveBeenCalled();
    })
});