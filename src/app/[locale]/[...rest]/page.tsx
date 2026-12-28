import { notFound } from 'next/navigation';

// Unknown nested URLs render the 404 page inside the site layout.
export default function CatchAllPage() {
  notFound();
}
