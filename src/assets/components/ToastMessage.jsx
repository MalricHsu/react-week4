import { useEffect, useRef } from "react";
import { Toast } from "bootstrap";

const ToastMessage = ({ toastContext }) => {
  const toastRef = useRef(null);
  useEffect(() => {
    if (toastContext.body && toastRef.current) {
      const toastInstance = new Toast(toastRef.current);
      toastInstance.show();
    }
  }, [toastContext]);

  return (
    <>
      <div
        className="toast-container position-fixed top-0 end-0 p-3"
        style={{ zIndex: 3000 }}
      >
        <div
          class="toast"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          ref={toastRef}
        >
          <div
            class={`toast-header ${
              toastContext.type === "success" ? "bg-success" : "bg-danger"
            }`}
          >
            <strong class="me-auto">{toastContext.title}</strong>
            <small class="text-muted">{toastContext.time}</small>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
          <div class="toast-body">{toastContext.body}</div>
        </div>
      </div>
    </>
  );
};

export default ToastMessage;
