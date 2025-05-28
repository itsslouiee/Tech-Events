import React, { createContext, useContext, useState } from "react";

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = ({ title, description, variant = "success" }) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 5000);
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="admin-panel-toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`admin-panel-toast ${
              toast.variant === "success"
                ? "admin-panel-toast-success"
                : "admin-panel-toast-error"
            }`}
          >
            <div className="admin-panel-toast-title">{toast.title}</div>
            <div className="admin-panel-toast-description">
              {toast.description}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
