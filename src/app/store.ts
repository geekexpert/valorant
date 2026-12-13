import { configureStore } from '@reduxjs/toolkit';
import agentListSlicer from '../features/valorant-feature/valorantSlicer'; // Updated import

export const store = configureStore({
    reducer: {
        agentList: agentListSlicer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

