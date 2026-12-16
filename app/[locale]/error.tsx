'use client';

import { Container, ErrorState } from '@/shared/ui';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="py-16">
      <ErrorState onRetry={reset} />
    </Container>
  );
}
