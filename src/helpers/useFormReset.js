import { useEffect } from 'react';

/*
 * Puts a field's own value back to its start when its form is reset, as that doesn't run onChange.
 * Keep setValue the same between renders, such as from useState.
 */
export const useFormReset = (inputId, setValue, startValue) => {
  useEffect(() => {
    const handleReset = (event) => {
      if (event.defaultPrevented || document.getElementById(inputId)?.form !== event.target) return;
      setValue(startValue);
    };
    // On the document, so it runs after the app's own onReset, which can cancel the reset
    document.addEventListener('reset', handleReset);
    return () => document.removeEventListener('reset', handleReset);
  }, [inputId, setValue, startValue]);
};
