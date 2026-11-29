import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
export type CardVariant='compact'|'inset'|'feature'|'metric'|'technical'|'callout'|'error'|'overlay'|'loading'|'empty';
export function cardClass(variant?:CardVariant,interactive=false,className?:string){return cn('ops-card',variant&&'ops-card-'+variant,interactive&&'ops-card-interactive',className);}
type Props=HTMLAttributes<HTMLDivElement>;
export function CardHeader({className,...props}:Props){return <div {...props} className={cn('ops-card-header',className)}/>;}
export function CardBody({className,...props}:Props){return <div {...props} className={cn('ops-card-body',className)}/>;}
export function CardFooter({className,...props}:Props){return <div {...props} className={cn('ops-card-footer',className)}/>;}
export function Card({className,...props}:Props){return <div {...props} className={cardClass(undefined,false,className)}/>;}
