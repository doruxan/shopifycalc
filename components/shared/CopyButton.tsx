'use client'

import { useState } from 'react'
import { Button, ButtonProps } from './Button'

export interface CopyButtonProps extends Omit<ButtonProps, 'children'> {
  text: string
  label?: string
}

export function CopyButton({ text, label = 'Copy', ...props }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }
  
  return (
    <Button {...props} onClick={handleCopy}>
      {copied ? 'Copied!' : label}
    </Button>
  )
}


