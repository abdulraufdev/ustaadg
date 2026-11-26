'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyPhoneButton({ phoneNumber }: { phoneNumber: string }) {
  const [message, setMessage] = useState('')

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(phoneNumber)
      setMessage('Phone number copied to clipboard!')
    } catch {
      setMessage('Could not access the clipboard. Please copy the number manually.')
    }
  }

  return (
    <div>
      <button type="button" className="copy-button" onClick={copyNumber} aria-label={`Copy phone number ${phoneNumber}`}>
        {message.startsWith('Phone') ? <Check size={15} /> : <Copy size={15} />}
        {message.startsWith('Phone') ? 'Copied' : 'Copy number'}
      </button>
      {message && <span className="copy-toast" role="status">{message}</span>}
    </div>
  )
}
