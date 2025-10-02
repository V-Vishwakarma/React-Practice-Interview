import { configureStore } from '@reduxjs/toolkit'
import counterReucer from '../features/Counter/counterSlice'

export const store = configureStore({
    reducer: {
        counter: counterReucer,
    },
})