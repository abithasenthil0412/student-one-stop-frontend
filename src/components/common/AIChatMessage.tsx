interface AIChatMessageProps {
  content: string
  role: 'assistant' | 'user'
}

export function AIChatMessage({ content, role }: AIChatMessageProps) {
  const isAssistant = role === 'assistant'
  return (
    <div className={`message-enter max-w-[85%] rounded-lg px-4 py-3 text-sm leading-6 ${isAssistant ? 'bg-[#DCEAE2] text-[#25332D]' : 'ml-auto bg-[#246B54] text-white'}`}>
      {content}
    </div>
  )
}
