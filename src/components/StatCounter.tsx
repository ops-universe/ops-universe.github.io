import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCountUp } from '@/hooks/useCountUp';
import { staggerItem } from './Reveal';

interface Props {
  icon: LucideIcon;
  label: string;
  value: number | string;
  note?: string;
}

export function StatCounter({ icon: Icon, label, value, note }: Props) {
  const numeric = typeof value === 'number';
  const { ref, value: n } = useCountUp<HTMLParagraphElement>(numeric ? value : 0);
  return (
    <motion.div variants={staggerItem} className="ops-card ops-card-metric group relative p-4">
      <dt className="flex items-center justify-between gap-2 text-sm text-muted">
        {label}
        <Icon className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
      </dt>
      <dd>
        <p ref={ref} className={numeric ? 'mt-3 font-mono text-2xl font-medium tracking-tight text-ink sm:text-3xl' : 'mt-4 font-mono text-lg font-medium leading-[2.25rem] tracking-tight text-ink sm:leading-[2.5rem]'}>
          {numeric ? n : value}
        </p>
        {note && <p className="mt-1.5 break-words font-mono text-xs text-muted">{note}</p>}
      </dd>
    </motion.div>
  );
}
