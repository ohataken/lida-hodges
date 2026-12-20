import Tooltip from '@mui/material/Tooltip'
import CancelIcon from '@mui/icons-material/Cancel'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PendingIcon from '@mui/icons-material/Pending'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import type { CheckState } from '../github/pullRequests.ts'

type Look = { Icon: typeof CheckCircleIcon; label: string }

const LOOKS: Record<CheckState, Look> = {
  success: { Icon: CheckCircleIcon, label: '成功' },
  failure: { Icon: CancelIcon, label: '失敗' },
  pending: { Icon: PendingIcon, label: '進行中' },
  neutral: { Icon: RemoveCircleIcon, label: 'ニュートラル' },
}

const NO_CHECKS: Look = { Icon: RadioButtonUncheckedIcon, label: 'チェックなし' }

type CheckStateIconProps = {
  state: CheckState | undefined
}

export function CheckStateIcon({ state }: CheckStateIconProps) {
  const { Icon, label } = state ? LOOKS[state] : NO_CHECKS
  return (
    <Tooltip title={label}>
      <Icon aria-label={label} />
    </Tooltip>
  )
}
