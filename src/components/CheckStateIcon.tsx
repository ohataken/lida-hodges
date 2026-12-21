import Tooltip from '@mui/material/Tooltip'
import type { SvgIconProps } from '@mui/material/SvgIcon'
import CancelIcon from '@mui/icons-material/Cancel'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PendingIcon from '@mui/icons-material/Pending'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import type { CheckState } from '../github/pullRequests.ts'

type Look = { Icon: typeof CheckCircleIcon; color: SvgIconProps['color']; label: string }

const LOOKS: Record<CheckState, Look> = {
  success: { Icon: CheckCircleIcon, color: 'success', label: '成功' },
  failure: { Icon: CancelIcon, color: 'error', label: '失敗' },
  pending: { Icon: PendingIcon, color: 'warning', label: '進行中' },
  neutral: { Icon: RemoveCircleIcon, color: 'disabled', label: 'ニュートラル' },
}

const NO_CHECKS: Look = { Icon: RadioButtonUncheckedIcon, color: 'disabled', label: 'チェックなし' }

type CheckStateIconProps = {
  state: CheckState | undefined
}

export function CheckStateIcon({ state }: CheckStateIconProps) {
  const { Icon, color, label } = state ? LOOKS[state] : NO_CHECKS
  return (
    <Tooltip title={label}>
      <Icon color={color} fontSize="small" aria-label={label} />
    </Tooltip>
  )
}
