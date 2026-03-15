import type { Metric } from '../../types'

interface Props {
  metric: Metric
}

function scoreColor(score: number): string {
  if (score >= 70) return 'bg-green-500'
  if (score >= 40) return 'bg-amber-400'
  return 'bg-red-400'
}

export function MetricGauge({ metric }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{metric.label}</span>
        <span className={`text-xs font-bold tabular-nums ${
          metric.score >= 70 ? 'text-green-600 dark:text-green-400' :
          metric.score >= 40 ? 'text-amber-600 dark:text-amber-400' :
          'text-red-500 dark:text-red-400'
        }`}>
          {metric.score}
        </span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${scoreColor(metric.score)}`}
          style={{ width: `${metric.score}%` }}
        />
      </div>
      {metric.feedback && (
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{metric.feedback}</p>
      )}
    </div>
  )
}
