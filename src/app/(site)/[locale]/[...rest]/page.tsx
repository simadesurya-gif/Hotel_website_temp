import { notFound } from 'next/navigation';

/** Rute tak dikenal di dalam locale diteruskan ke not-found.tsx berbahasa sesuai locale. */
export default function CatchAllNotFound() {
  notFound();
}
