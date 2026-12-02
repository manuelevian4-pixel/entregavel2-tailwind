import clsx from 'clsx'

// Cada variante tem as classes escritas por completo
const variantes = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  outline: 'border border-blue-600 text-blue-600 hover:bg-blue-50',
}

const tamanhos = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

export default function Button({ children, variant = 'primary', size = 'md', disabled = false, ...props }) {
  return (
    <button
      disabled={disabled}
      className={clsx(
        'rounded-lg font-semibold transition-colors',
        variantes[variant],
        tamanhos[size],
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      {...props}
    >
      {children}
    </button>
  )
}