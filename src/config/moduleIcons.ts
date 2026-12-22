import {
  MessageCircle,
  Instagram,
  ShoppingCart,
  Monitor,
  Target,
  TrendingUp,
  Boxes,
  Truck,
  Users,
  Wallet,
  Globe,
  Database,
  Package,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  ecommerce: ShoppingCart,
  pos: Monitor,
  crm: Target,
  sales: TrendingUp,
  inventory: Boxes,
  purchase: Truck,
  hrms: Users,
  finance: Wallet,
  website: Globe,
  masters: Database,
};

export function moduleIcon(slug: string): LucideIcon {
  return ICONS[slug] ?? Package;
}
