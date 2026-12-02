import clsx from 'clsx'

// As cores de fundo e texto mudam conforme a prop "variant"
const variantes = {
  success: 'bg-green-100 text-green-800 border-green-500',
  error: 'bg-red-100 text-red-800 border-red-500',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-500',
}

export default function Alert({ children, variant = 'success' }) {
  return (
    <div className={clsx('rounded-lg border-l-4 p-4', variantes[variant])}>
      {children}
    </div>
  )
}