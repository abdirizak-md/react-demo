import { INCREAMENT, DECREAMENT, INCREAMENT_BY } from "./actionTypes";

const initialState = {
    value: 0
}

export function counterReducer(state = initialState, action) {
    switch (action.type) {
        case INCREAMENT:
            return {value: state.value += 1}
    
        case DECREAMENT:
            return {value: state.value -= 1}
    
        case INCREAMENT_BY:
            return {value: state.value + action.payload}
    
        default:
            return state
    }
}