import clsx from 'clsx'

const variantes = {
  default: 'bg-gray-100 text-gray-800',
  success: 'bg-green-100 text-green-800',
  danger: 'bg-red-100 text-red-800',
  warning: 'bg-yellow-100 text-yellow-800',
  info: 'bg-blue-100 text-blue-800',
}

export default function Badge({ children, variant = 'default' }) {
  return (
    <span className={clsx('inline-block rounded-full px-3 py-1 text-xs font-semibold', variantes[variant])}>
      {children}
    </span>
  )
}