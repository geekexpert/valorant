import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Agent, AgentState } from './agent';
import { fetchAgent } from './valorantAPI';

// We will not use RTX Query here, as we want to have more control over the state and actions, 
// and also to demonstrate how to use createAsyncThunk and createSlice with TypeScript.
// But in AI era, we will use RTX Query for data fetching and caching. We are cavemen who is doing AI
export const getAgents = createAsyncThunk<Agent[], void, { rejectValue: string }>(
  'agents/getAgents', // Unique action name for this feature
  async (_, { signal, rejectWithValue }) => {
    try {
      return await fetchAgent(signal);
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'Failed to fetch agents'
      );
    }
  }
);

const initialState: AgentState = {
  agents: [],
  status: 'idle',
  error: null
};

const agentSlicer = createSlice({
  name: 'agents',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder.addCase(getAgents.pending, (state) => {
      state.status = 'loading';
    })
    .addCase(getAgents.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.agents = action.payload;
    })
    .addCase(getAgents.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.payload ?? 'Failed to fetch agents'; 
    });
  }
});

export const {} = agentSlicer.actions;

export default agentSlicer.reducer;