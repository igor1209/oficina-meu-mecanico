import { Cog, Disc3, Droplets, Fuel, MonitorCog, Siren, Truck, Zap } from 'lucide-react'
import type { Service } from '../data/site'

const map = {
  injector: Fuel,
  scan: MonitorCog,
  engine: Cog,
  axle: Disc3,
  bolt: Zap,
  fleet: Truck,
  siren: Siren,
  wash: Droplets,
}

export function ServiceIcon({ name, className }: { name: Service['icon']; className?: string }) {
  const Icon = map[name]
  return <Icon className={className} aria-hidden strokeWidth={1.75} />
}
