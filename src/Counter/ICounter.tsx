import type { Dispatch, SetStateAction } from 'react';

export type CounterProps = { initialCount?: number; };
export interface IButtonsProps {
    dataTestId: string;
    setCounter: Dispatch<SetStateAction<number>>;
}