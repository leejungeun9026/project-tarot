import { create } from "zustand";

const useGlobalAlertDialog = create((set) => ({
  open: false,
  title: "제목",
  description: "설명",
  confirmText: "확인",
  cancelText: "",
  onConfirm: undefined,

  showDialog: (options) =>
    set({
      open: true,
      ...options
    }),

  closeDialog: () => set({ open: false })
}));

export default useGlobalAlertDialog