import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import {
  persistStore,
  persistReducer,
  FLUSH, 
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';
import authReducer from './authSlice';

const createNoopStorage = () => ({ //Noop--> No operation
    //when app runs on the server like Nextjs,localStorage doesn't exist by default(Serv.. S.R) and if we trye to access it, our app will crash
    //this noop storage fn returns null or a Promise and act as a fake storage --> app crash hone se bachata hai 
  getItem() {
    return Promise.resolve(null); //returns null and tells redux there is no saved state 
    //redux persists takes a promise, so we wrap the NULL inside a Promise and resolve that
  },
  setItem(_key: string, value: string) { //_ underscores tell the program it is intentionally unused
    return Promise.resolve(value);
  },
  removeItem() {
    return Promise.resolve();
  },
});


let storage;
if(typeof window !== 'undefined'){
    storage=createWebStorage('local');
}else{
    storage=createNoopStorage();
}



const rootReducer = combineReducers({ //rootReducer is our combined reducer from Redux--> it manages our all slices of the global state
  auth: authReducer,
});

const persistConfig = {
  key: 'root',  // key or title of our localStorage, we can see this key when run our website in the console or inspect
  storage, //tells react to use local storage for saving the state
  whitelist: ['auth'], //saves only the Auth data, nothing else--> idk to save only Auth rn, maybe save data, or faster processing
};


//persistReducer--> higher-order reducer, which wraps our normal reducers inside it
//it is used to- It catches  state changes and saves them to storage, and rehydrates (restores) them on page load.
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
