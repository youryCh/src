import type {MenuProps} from 'antd';

/**
 * Main menu item type.
 */
export type TMenuItem = Required<MenuProps>['items'][number];

/**
 * Error component props.
 *
 * @prop {Error & {digest?: string}} error Error object.
 * @prop {() => void} reset Reset page method.
 */
export interface IErrorProps {
  error: Error & {digest?: string};
  reset: () => void;
}

/**
 * @prop {boolean} isOpen open modal flag.
 * @prop {() => void} onCancel cancel modal handler.
 */
export interface IModalProps {
  isOpen: boolean;
  onCancel: () => void;
}
