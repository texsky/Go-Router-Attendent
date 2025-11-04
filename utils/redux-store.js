import { createSlice,configureStore } from '@reduxjs/toolkit';

const Slice = createSlice({
    name:'global-scope',
    initialState:{
        Auth:false,
    },
    reducers:{
        setAuth(state,payload){
            state.Auth = payload.payload;
        }
    }
});

const Store = configureStore({reducer:Slice.reducer});

const Actions = Slice.actions;


export { Store, Actions };