import { useScroll, useTransform } from 'framer-motion'

export function useParallax(ref, inputRange, outputRange) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  return useTransform(scrollYProgress, inputRange, outputRange)
}
