import type { ComponentProps } from 'react'
import { Link, type LinkProps } from 'react-router'
import { cn } from '@/lib/utils'

type ActionLinkProps = { quiet?: boolean } & (
  | (LinkProps & { href?: never })
  | (ComponentProps<'a'> & { href: string; to?: never }))

export default function ActionLink({ className, quiet = false, ...props }: ActionLinkProps) {
  const classes = cn(quiet ? 'inline-flex min-h-11 max-w-full items-center rounded-sm py-2 font-semibold underline underline-offset-4' : 'button-primary max-w-full', className)

  if (props.href !== undefined) {
    return <a {...props} className={classes} />
  }

  return <Link {...props} className={classes} />
}
