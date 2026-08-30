import { useEffect, useRef, useState, type ReactNode, type ElementType } from 'react'

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  y?: number
  duration?: number
  [key: string]: unknown
}

export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  y = 24,
  duration = 700,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => setSettled(true), duration + delay)
    return () => clearTimeout(timer)
  }, [visible, duration, delay])

  return (
    <Tag
      ref={ref}
      className={className}
      {...rest}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        ...(settled
          ? {}
          : {
              transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
              transitionDelay: `${delay}ms`,
            }),
      }}
    >
      {children}
    </Tag>
  )
}
