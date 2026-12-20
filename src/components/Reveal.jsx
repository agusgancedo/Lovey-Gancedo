import { useEffect, useRef, useState } from 'react'

const VISIBILITY_THRESHOLD = 0.15
const BOTTOM_MARGIN = '0px 0px -8% 0px'

const observerUnsupported = () => typeof IntersectionObserver === 'undefined'

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(observerUnsupported)

  useEffect(() => {
    const element = elementRef.current
    if (!element || isVisible) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsVisible(true)
        observer.disconnect()
      },
      { threshold: VISIBILITY_THRESHOLD, rootMargin: BOTTOM_MARGIN },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [isVisible])

  const classes = ['reveal', isVisible && 'is-visible', className].filter(Boolean).join(' ')

  return (
    <Tag
      ref={elementRef}
      className={classes}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
