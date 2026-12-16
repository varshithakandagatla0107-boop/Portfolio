import { useId, useState } from 'react';
import { cx } from '../../utils/cx';
import './ui.css';

/**
 * Accessible expand/collapse disclosure with plain-language toggle label.
 */
export function Disclosure({
  summaryLabel = 'Read more',
  expandedLabel = 'Show less',
  defaultOpen = false,
  children,
  className,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <div className={cx('disclosure', className)}>
      <button
        type="button"
        id={triggerId}
        className="disclosure__trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{open ? expandedLabel : summaryLabel}</span>
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className="disclosure__panel"
        hidden={!open}
      >
        {children}
      </div>
    </div>
  );
}
