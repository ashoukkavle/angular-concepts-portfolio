import{createAction,props}from'@ngrx/store';



// Action =>operation your going to perform on data
export const increment = createAction(
    '[Counter] Increment Action',
);
export const decrement = createAction(
    '[Counter] Decrement Action',
); 