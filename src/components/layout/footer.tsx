import { VisitorCount } from '@/components/visitor-count'

import { Container } from './container'

export function Footer() {
  return (
    <footer className="border-t">
      <Container>
        <div className="flex flex-col items-center gap-3 py-8 sm:flex-row sm:justify-between">
          <p className="text-muted-foreground text-sm">
            © 2024 NextJS Starter. 모든 권리 보유.
          </p>
          <VisitorCount />
        </div>
      </Container>
    </footer>
  )
}
