import { createContext, useContext, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = (type, title, message) => {
    const id = Date.now();
    setToast({ id, type, title, message });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3000);
  };

  const color = toast?.type === "error" ? "danger" : toast?.type;

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div
          className={`alert alert-${color} position-fixed top-0 end-0 m-3 shadow`}
          style={{ zIndex: 2000 }}
        >
          <strong>{toast.title}</strong>
          <div>{toast.message}</div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);