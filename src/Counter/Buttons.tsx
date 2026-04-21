

import type { IButtonsProps } from './ICounter';

export function Buttons({ dataTestId, setCounter }: IButtonsProps) {
    return (
        <div>
            <button name='reset' data-testid={`${dataTestId}-ResetBtn`} onClick={() => setCounter(0)}>
                Reset
            </button>
            <button name='decrement' data-testid={`${dataTestId}-DecrementBtn`} onClick={() => setCounter((prev) => prev - 1)}>
                Decrement
            </button>
            <button name='increment' data-testid={`${dataTestId}-IncrementBtn`} onClick={() => setCounter((prev) => prev + 1)}>
                Increment
            </button>
        </div>
    )
}