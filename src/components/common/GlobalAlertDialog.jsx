
import useGlobalAlertDialog from "@/store/useGlobalAlertDialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";

function GlobalAlertDialog() {
  const { open, title, description, confirmText, cancelText, onConfirm, closeDialog } =
    useGlobalAlertDialog();
  return (
    <AlertDialog open={open} onOpenChange={closeDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          {cancelText &&
            <AlertDialogCancel>{cancelText}</AlertDialogCancel>
          }
          <AlertDialogAction
            onClick={() => {
              onConfirm?.();
              closeDialog();
            }}
          >
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default GlobalAlertDialog