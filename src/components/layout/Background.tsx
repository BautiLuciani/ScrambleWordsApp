import type { ReactNode } from "react"

interface Props {
    children: ReactNode
}

const Background = ({ children }: Props) => {
    return (
    <div
      className="
        min-h-screen
        relative
        overflow-hidden
        bg-linear-to-r 
        from-purple-400 
        to-indigo-300
      "
    >
      {/* Soft violet accents */}
      <div className="absolute top-[-20%] left-[-10%] w-125 h-125 bg-purple-300/25 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-125 h-125 bg-indigo-300/25 rounded-full blur-[140px]" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

export default Background
