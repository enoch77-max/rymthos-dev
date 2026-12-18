import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';

interface Props {
  id: string;
  title: string;
  number?: number;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export default function Fold({ id, title, number, open, onToggle, children }: Props) {
  return (
    <div className="fold" id={id}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={`more-${id}`} onClick={onToggle}>
          {number && (
            <span className="mono" aria-hidden="true">
              0{number}
            </span>
          )}
          {title}
          <Plus aria-hidden="true" />
        </button>
      </h3>
      <div className="disclosure" id={`more-${id}`} inert={!open}>
        <div>
          <div className="fold-panel">{children}</div>
        </div>
      </div>
    </div>
  );
}
