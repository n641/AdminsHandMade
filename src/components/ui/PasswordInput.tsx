import type { ComponentProps, Ref } from 'react'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { InputField } from './InputField'

type PasswordInputProps = Omit<ComponentProps<typeof InputField>, 'type' | 'endAdornment'> & {
  ref?: Ref<HTMLInputElement>
}

export function PasswordInput({ ref, ...props }: PasswordInputProps) {
  const { t } = useTranslation('auth')
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye

  return (
    <InputField
      {...props}
      ref={ref}
      type={visible ? 'text' : 'password'}
      endAdornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t('password.hide') : t('password.show')}
          aria-pressed={visible}
          className="flex items-center text-ink-muted/70 transition-colors hover:text-ink-muted"
        >
          <Icon className="size-5" aria-hidden />
        </button>
      }
    />
  )
}
