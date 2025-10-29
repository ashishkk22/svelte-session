import { writable, type Writable } from 'svelte/store';

export function localStorageStore<T>(key: string, initialValue: T): Writable<T> {
    let saved = localStorage.getItem(key);
    let startValue = saved ? (JSON.parse(saved) as T) : initialValue;

    const store = writable<T>(startValue);

    store.subscribe((value) => {
        localStorage.setItem(key, JSON.stringify(value));
    });

    return store;
}
