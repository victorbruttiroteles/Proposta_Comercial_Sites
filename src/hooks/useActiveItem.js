import { useState, useEffect } from 'react'

export function useActiveItem(refs, threshold = 0.4) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const observers = refs.map((ref, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveIndex(i) },
        { threshold }
      )
      if (ref.current) observer.observe(ref.current)
      return observer
    })
    return () => observers.forEach(o => o.disconnect())
  }, [refs, threshold])

  return activeIndex
}
