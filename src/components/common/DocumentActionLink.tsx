import { ArrowUpRight, Download, FileText } from 'lucide-react';

interface DocumentActionLinkProps {
  href: string;
  label?: string;
  fileName?: string;
  isPdf?: boolean;
  showDownloadButton?: boolean;
}

export function isPdfUrl(url: string): boolean {
  return /\.pdf(\?|#|$)/i.test(url);
}

export function DocumentActionLink({
  href,
  label = 'View PDF',
  fileName,
  isPdf = isPdfUrl(href),
  showDownloadButton = false,
}: DocumentActionLinkProps) {
  if (!isPdf) {
    return (
      <a
        href={href}
        download
        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-semibold transition-all"
      >
        <span>{label}</span>
        <Download className="w-3.5 h-3.5" />
      </a>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-semibold transition-all"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>

      {showDownloadButton && (
        <a
          href={href}
          download
          aria-label={fileName ? `Download ${fileName}` : 'Download PDF'}
          className="inline-flex items-center p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}