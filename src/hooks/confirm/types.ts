export interface ConfirmProps {
  title: string;
  description?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}
