import { INCREAMENT, DECREAMENT, INCREAMENT_BY } from "./actionTypes";

export const increament = () => ({
    type: INCREAMENT
});

export const decreament = () => ({
    type: DECREAMENT
});

export const increamentBy = (number) => ({
    type: INCREAMENT_BY,
    payload: number
})