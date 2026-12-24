import Swal, { type SweetAlertIcon, type SweetAlertPosition } from "sweetalert2";

export interface ToastOptions {
  title: string;
  text?: string;
  icon?: SweetAlertIcon;
  timer?: number;
  position?: SweetAlertPosition;
}

export interface ConfirmOptions {
  title: string;
  text?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
  isDangerous?: boolean;
  icon?: SweetAlertIcon;
}

/**
 * Global SweetAlert2 Toast with Ratiwal Dream Estates background logo watermark
 */
export const ratiwalToast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3500,
  timerProgressBar: true,
  customClass: {
    popup: "ratiwal-sweetalert-toast",
    title: "ratiwal-toast-title",
    htmlContainer: "ratiwal-toast-body",
    timerProgressBar: "ratiwal-toast-progressbar",
  },
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
});

/**
 * Global SweetAlert2 Modal with Ratiwal Dream Estates background logo watermark
 */
export const ratiwalModal = Swal.mixin({
  customClass: {
    popup: "ratiwal-sweetalert-modal",
    title: "ratiwal-modal-title",
    htmlContainer: "ratiwal-modal-body",
    confirmButton: "ratiwal-modal-confirm-btn",
    cancelButton: "ratiwal-modal-cancel-btn",
  },
  buttonsStyling: false,
});

/**
 * Convenient helper functions for toasts with background logo
 */
export const showToast = {
  success: (title: string, text?: string) => {
    return ratiwalToast.fire({
      icon: "success",
      titleText: title,
      text,
    });
  },

  error: (title: string, text?: string) => {
    return ratiwalToast.fire({
      icon: "error",
      titleText: title,
      text,
      timer: 4500,
    });
  },

  warning: (title: string, text?: string) => {
    return ratiwalToast.fire({
      icon: "warning",
      titleText: title,
      text,
    });
  },

  info: (title: string, text?: string) => {
    return ratiwalToast.fire({
      icon: "info",
      titleText: title,
      text,
    });
  },
};

/**
 * Confirmation dialog helper (for delete or high-impact actions)
 */
export async function showConfirmModal({
  title,
  text,
  confirmButtonText = "Yes, proceed",
  cancelButtonText = "Cancel",
  isDangerous = false,
  icon = "warning",
}: ConfirmOptions): Promise<boolean> {
  const result = await ratiwalModal.fire({
    titleText: title, // plain text: titles can hold saved content such as an FAQ question
    text,
    icon,
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    reverseButtons: true,
    focusCancel: true,
    customClass: {
      popup: "ratiwal-sweetalert-modal",
      title: "ratiwal-modal-title",
      htmlContainer: "ratiwal-modal-body",
      confirmButton: isDangerous
        ? "ratiwal-modal-danger-btn"
        : "ratiwal-modal-confirm-btn",
      cancelButton: "ratiwal-modal-cancel-btn",
    },
  });

  return result.isConfirmed;
}

/**
 * Specialized single delete confirmation
 */
export async function confirmDeleteInquiry(reference: string, clientName?: string): Promise<boolean> {
  return showConfirmModal({
    title: "Delete Lead Inquiry?",
    text: `Lead ${reference}${clientName ? ` (${clientName})` : ""} moves to Trash with its notes. It stays there until you delete it from Trash.`,
    confirmButtonText: "Delete Inquiry",
    cancelButtonText: "Cancel",
    isDangerous: true,
    icon: "warning",
  });
}

/**
 * Specialized bulk delete confirmation
 */
export async function confirmBulkDeleteInquiries(count: number): Promise<boolean> {
  return showConfirmModal({
    title: `Delete ${count} Lead Inquiries?`,
    text: `${count} leads move to Trash with their notes. They stay there until you delete them from Trash.`,
    confirmButtonText: `Delete ${count} Leads`,
    cancelButtonText: "Cancel",
    isDangerous: true,
    icon: "warning",
  });
}

/**
 * Waits for a save, edit or delete action and shows its result as a toast.
 * Returns the action's own result, so callers handle it as before.
 */
export async function withToast<T>(action: Promise<T>, done: string): Promise<T> {
  let res: T;
  try {
    res = await action;
  } catch (error) {
    showToast.error("Not saved", "Please check your connection and try again.");
    throw error;
  }
  const r = res as { success?: boolean; message?: string; error?: string } | undefined;
  if (r?.success === false) showToast.error("Not saved", r.message || r.error || "Please try again.");
  else showToast.success(done);
  return res;
}
