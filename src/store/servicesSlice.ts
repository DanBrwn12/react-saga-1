import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Service, ServiceDetails } from '../types';

interface RequestState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface DetailsState extends RequestState<ServiceDetails> {
  id: string | null;
}

interface ServicesState {
  list: RequestState<Service[]>;
  details: DetailsState;
}

const idle = {
  data: null,
  loading: false,
  error: null,
};

const initialState: ServicesState = {
  list: { ...idle },

  details: {
    ...idle,
    id: null,
  },
};

const servicesSlice = createSlice({
  name: 'services',

  initialState,

  reducers: {
    listRequested(state) {
      state.list = {
        ...idle,
        loading: true,
      };
    },

    listSucceeded(state, action: PayloadAction<Service[]>) {
      state.list = {
        ...idle,
        data: action.payload,
      };
    },

    listFailed(state, action: PayloadAction<string>) {
      state.list = {
        ...idle,
        error: action.payload,
      };
    },

    detailsRequested(state, action: PayloadAction<string>) {
      state.details = {
        ...idle,
        id: action.payload,
        loading: true,
      };
    },

    detailsSucceeded(state, action: PayloadAction<ServiceDetails>) {
      state.details = {
        ...idle,
        id: state.details.id,
        data: action.payload,
      };
    },

    detailsFailed(state, action: PayloadAction<string>) {
      state.details = {
        ...idle,
        id: state.details.id,
        error: action.payload,
      };
    },
  },
});

export const {
  listRequested,
  listSucceeded,
  listFailed,
  detailsRequested,
  detailsSucceeded,
  detailsFailed,
} = servicesSlice.actions;

export default servicesSlice.reducer;
