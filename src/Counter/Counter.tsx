import { useState } from 'react';
import type { CounterProps } from './ICounter';
import { Buttons } from './Buttons';
import { getNumber } from '../mocks/mocks';

const dataTestId: string = 'Counter';
const Counter = ({ initialCount = 0 }: CounterProps) => {
    const [counter, setCounter] = useState<number>(initialCount);
    const temp = getNumber();
    return (
        <div>
            <header>
                <h1 data-testid={`${dataTestId}-Header`}>Paco, this is a counter</h1>
            </header>
            <div data-testid={`${dataTestId}-Value`}>{counter}</div>
            <Buttons dataTestId={dataTestId} setCounter={setCounter} />
        </div>

    )   
};
export default Counter;