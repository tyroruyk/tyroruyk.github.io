import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => (
  <section className="min-h-[70vh] flex items-center justify-center py-20">
    <div className="max-w-lg mx-auto px-6 text-center">
      <p className="eyebrow mb-3">404 Error</p>
      <h1 className="font-serif text-7xl sm:text-8xl font-normal text-text-primary mb-4">Lost?</h1>
      <p className="text-ink-muted mb-8">
        This page doesn&rsquo;t exist or has been moved. Let&rsquo;s get you back on track.
      </p>
      <Link
        to="/"
        className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-text-primary text-deep-bg font-medium hover:bg-ink-soft transition-colors"
      >
        <ArrowLeft size={20} />
        Back Home
      </Link>
    </div>
  </section>
);

export default NotFound;
