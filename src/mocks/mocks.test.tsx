import { render } from '@testing-library/react';
import Counter from '../Counter/Counter';
import { Cart, getNumber, messages } from './mocks';
import {describe, expect, test, vi } from "vitest";


describe ("testing mocks", () => {
    test('getNumber should have been called', () => {
        const getNumber = vi.fn(() => 5000);
        const number = getNumber();
        expect(number).toBe(5000);
        expect(getNumber).toHaveBeenCalled();
        expect(getNumber).toHaveReturnedWith(5000);
    });
    test('should spyOn getApples', () => {
        const spy = vi.spyOn(Cart, "getApples");
        const apples = Cart.getApples();
        expect(spy).toHaveBeenCalled();
        expect(Cart.getApples()).toBe(42);
    });
    test('should spyOn getApples and mock Implementation', () => {
        const spy = vi.spyOn(Cart, "getApples").mockImplementation(() => 1);
        const apples = Cart.getApples();
        expect(spy).toHaveBeenCalled();
        expect(apples).toBe(1);
    });
    test('should get the latest message with a spy', () => {
        const spy = vi.spyOn(messages, "getLatest");
        expect(spy.getMockName()).toEqual(messages.items[messages.items.length - 1]);
        expect(spy).toHaveBeenCalledTimes(1);
    });
    test('passing down the mock', () => {
        const callback = vi.fn();
        messages.onItem(callback);
        messages.addItem({ message: 'Message 3', from: 'Testchild' });
        expect(callback).toHaveBeenCalledWith({ message: 'Message 3', from: 'Testchild' });
    });
});