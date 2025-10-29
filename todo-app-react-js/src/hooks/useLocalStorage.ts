import { useState } from "react";

function useLocalStorage<T>(key: string, initialValue: T | (() => T)) {
  const [value, _setValue] = useState(() => {
    const jsonValue = localStorage.getItem(key);

    if (jsonValue !== null) {
      const dataFromLocal = JSON.parse(jsonValue);

      return dataFromLocal as T;
    }

    if (initialValue instanceof Function) {
      return initialValue();
    } else {
      return initialValue;
    }
  });

  const setValue = (newState: T | (() => T)) => {
    const value = newState instanceof Function ? newState() : newState;
    _setValue(value);
    localStorage.setItem(key, JSON.stringify(value));
  };

  return [value, setValue] as const;
}

export default useLocalStorage;
