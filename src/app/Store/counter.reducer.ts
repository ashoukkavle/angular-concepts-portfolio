import {createReducer, on, State} from '@ngrx/store';
import { decrement, increment } from './counter.action';


export const initialValue = 0;
export const counterReducer = createReducer(initialValue,
    on(increment,(State:number)=>State+1),
    on(decrement,(State:number)=>State-1));

export interface AppStore{
    count:number;
}