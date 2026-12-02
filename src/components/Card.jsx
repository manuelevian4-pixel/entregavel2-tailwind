// Card refatorado: agora só com classes do Tailwind
export default function Card({ titulo, descricao, children }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-md flex flex-col gap-3">
      <h3 className="text-lg font-bold text-gray-900">{titulo}</h3>
      {descricao && <p className="text-gray-600">{descricao}</p>}
      {children}
    </div>
  )
}