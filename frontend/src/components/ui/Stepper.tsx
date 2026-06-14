import { cn } from '../../lib/utils'

interface Step {
  label: string
  status: 'completed' | 'current' | 'pending'
}

interface StepperProps {
  steps: Step[]
  className?: string
}

export function Stepper({ steps, className }: StepperProps) {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      {steps.map((step, index) => (
        <div key={index} className="flex items-center flex-1">
          <div className="flex flex-col items-center flex-1">
            <div
              className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-200 shadow-sm',
                step.status === 'completed' && 'bg-green-500 text-white shadow-green-200',
                step.status === 'current' && 'bg-primary text-white shadow-primary/30 ring-4 ring-primary/20',
                step.status === 'pending' && 'bg-slate-200 text-slate-500'
              )}
            >
              {step.status === 'completed' ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <span className="text-sm">{index + 1}</span>
              )}
            </div>
            <span
              className={cn(
                'mt-3 text-sm font-medium',
                step.status === 'current' && 'text-primary font-semibold',
                step.status === 'completed' && 'text-green-600',
                step.status === 'pending' && 'text-slate-400'
              )}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                'h-1 flex-1 mx-4 rounded-full transition-colors',
                step.status === 'completed' ? 'bg-green-500' : 'bg-slate-200'
              )}
            />
          )}
        </div>
      ))}
    </div>
  )
}

