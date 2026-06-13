import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type CommonButtonProps = {
  icon?: ReactNode;
  variant?: ButtonVariant;
  children: ReactNode;
};

type AnchorButtonProps = CommonButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = CommonButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = AnchorButtonProps | NativeButtonProps;

const variants: Record<ButtonVariant, string> = {
  primary:
    'border-violet-400/40 bg-violet-500 text-white shadow-violet hover:bg-violet-400 focus-visible:ring-violet-300',
  secondary:
    'border-slate-500/40 bg-slate-900/80 text-slate-100 hover:border-sky-300/50 hover:bg-slate-900 focus-visible:ring-sky-300',
  ghost:
    'border-transparent bg-transparent text-slate-300 hover:bg-white/5 hover:text-white focus-visible:ring-slate-300',
};

export function Button({ href, icon, variant = 'primary', children, className, ...props }: ButtonProps) {
  const classes = cn(
    'inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
    variants[variant],
    className,
  );

  if (href) {
    return (
      <a className={classes} href={href} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {icon}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {icon}
      <span>{children}</span>
    </button>
  );
}
