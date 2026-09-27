/**
 * @prop {boolean} isOpen open modal flag.
 * @prop {() => void} onCancel cancel modal handler.
 */
export interface IModalProps {
  isOpen: boolean;
  onCancel: () => void;
}
