import type { SagaIterator } from 'redux-saga';

import { call, cancelled, put, takeLatest } from 'redux-saga/effects';

import { getDetails, getServices } from '../api/services';
import type { Service, ServiceDetails } from '../types';

import {
  listRequested,
  listSucceeded,
  listFailed,
  detailsRequested,
  detailsSucceeded,
  detailsFailed,
} from './servicesSlice';

type RequestAction = ReturnType<typeof listRequested> | ReturnType<typeof detailsRequested>;

function* loadServices(action: RequestAction): SagaIterator {
  const controller = new AbortController();

  try {
    if (detailsRequested.match(action)) {
      const service: ServiceDetails = yield call(getDetails, action.payload, controller.signal);

      yield put(detailsSucceeded(service));
    } else {
      const services: Service[] = yield call(getServices, controller.signal);

      yield put(listSucceeded(services));
    }
  } catch (error) {
    let message = 'Произошла ошибка!';

    if (error instanceof TypeError) {
      message = 'Не удалось подключиться к серверу.';
    } else if (error instanceof Error) {
      message = error.message;
    }

    const failed = detailsRequested.match(action) ? detailsFailed : listFailed;

    yield put(failed(message));
  } finally {
    if (yield cancelled()) {
      controller.abort();
    }
  }
}

export function* servicesSaga(): SagaIterator {
  yield takeLatest(listRequested.type, loadServices);

  yield takeLatest(detailsRequested.type, loadServices);
}
