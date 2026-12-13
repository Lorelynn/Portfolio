import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import cx from '../../utils/cx';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'md' | 'lg';
export type ButtonShape = 'rounded' | 'pill';

type BaseProps = {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  isDisabled?: boolean;
  testId?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  className?: string;
};

type LinkButtonProps = BaseProps & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof BaseProps | 'children'
  >;

type ActionButtonProps = BaseProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof BaseProps | 'children'
  >;

export type ButtonProps = LinkButtonProps | ActionButtonProps;

type IconSlotProps = {
  position: 'start' | 'end';
  icon?: ReactNode;
};

function IconSlot({ position, icon }: IconSlotProps): ReactNode {
  if (!icon) return null;

  return (
    <span className={`btn-icon btn-icon-${position}`} aria-hidden="true">
      {icon}
    </span>
  );
}

export default function Button(props: ButtonProps): ReactNode {
  const {
    label,
    variant = 'primary',
    size = 'md',
    shape = 'rounded',
    fullWidth = false,
    isDisabled = false,
    testId,
    startIcon,
    endIcon,
    className,
    ...rest
  } = props;

  const classes = cx(
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    `btn-${shape}`,
    fullWidth && 'btn-full',
    isDisabled && 'btn-disabled',
    className,
  );

  const content = (
    <>
      <IconSlot position="start" icon={startIcon} />
      <span>{label}</span>
      <IconSlot position="end" icon={endIcon} />
    </>
  );

  if (props.href !== undefined) {
    const anchorProps = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'>;

    return (
      <a
        {...anchorProps}
        className={classes}
        data-testid={testId}
        rel={anchorProps.target === '_blank' ? 'noopener noreferrer' : anchorProps.rel}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : anchorProps.tabIndex}
      >
        {content}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

  return (
    <button
      type="button"
      {...buttonProps}
      className={classes}
      data-testid={testId}
      disabled={isDisabled}
    >
      {content}
    </button>
  );
}
