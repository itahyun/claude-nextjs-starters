import { Badge } from '@/components/ui/badge'
import { getTodayVisitorCount } from '@/lib/visitors'

export async function VisitorCount() {
  const count = await getTodayVisitorCount()

  return (
    <Badge variant="secondary" className="font-normal">
      오늘 방문자 {count.toLocaleString()}명
    </Badge>
  )
}
