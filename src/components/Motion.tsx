'use client'

import { MotionConfig, motion, type HTMLMotionProps } from 'motion/react'

const CLASSIC_EASE = [0.22, 1, 0.36, 1] as const

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export function FadeIn({
  children,
  delay = 0,
  immediate = false,
  className,
  ...props
}: HTMLMotionProps<'div'> & {
  delay?: number
  immediate?: boolean
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease: CLASSIC_EASE }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: CLASSIC_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function FadeInStagger({
  children,
  faster = false,
  immediate = false,
  className,
  ...props
}: HTMLMotionProps<'div'> & {
  faster?: boolean
  immediate?: boolean
}) {
  const staggerChildren = faster ? 0.04 : 0.07

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren,
            },
          },
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function FadeInItem({
  children,
  className,
  ...props
}: HTMLMotionProps<'div'>) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: CLASSIC_EASE },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
