import { useCallback, useRef, useState } from 'react';

/**
 * Keeps the list of toasts for a `ToastStack`. `addToast` adds one, such as `addToast('Course saved', {
 * duration: 5000 })`, and returns its `id`. The second part can be any of `Toast`'s props. `removeToast`
 * removes one by its `id`, and is what to pass as the stack's `onClose`.
 *
 * @returns {{ toasts: ToastStackProps['toasts'], addToast: (message: import('react').ReactNode, options?: Omit<ToastProps, 'id' | 'children' | 'onClose'>) => number, removeToast: (id: string | number) => void }}
 */
export const useToasts = () => {
  const [toasts, setToasts] = useState([]);
  const nextIdRef = useRef(1);

  // These never change, so they're safe to use in an effect
  const addToast = useCallback((message, options) => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    setToasts((current) => [...current, { ...options, id, message }]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
};
