import {
  Globe,
  Smartphone,
  Code2,
  ShoppingCart,
  FileCode2,
  ShoppingBag,
  Palette,
  Bot,
  Webhook,
  Cpu,
  Layers,
  Wrench,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

interface ServiceIconProps {
  iconKey: ServiceIconKey;
  size?: number;
  strokeWidth?: number;
}

export default function ServiceIcon({
  iconKey,
  size = 22,
  strokeWidth = 2.2,
}: ServiceIconProps) {
  switch (iconKey) {
    case "globe":
      return <Globe size={size} strokeWidth={strokeWidth} />;
    case "smartphone":
      return <Smartphone size={size} strokeWidth={strokeWidth} />;
    case "code":
      return <Code2 size={size} strokeWidth={strokeWidth} />;
    case "cart":
      return <ShoppingCart size={size} strokeWidth={strokeWidth} />;
    case "filecode":
      return <FileCode2 size={size} strokeWidth={strokeWidth} />;
    case "bag":
      return <ShoppingBag size={size} strokeWidth={strokeWidth} />;
    case "palette":
      return <Palette size={size} strokeWidth={strokeWidth} />;
    case "bot":
      return <Bot size={size} strokeWidth={strokeWidth} />;
    case "webhook":
      return <Webhook size={size} strokeWidth={strokeWidth} />;
    case "cpu":
      return <Cpu size={size} strokeWidth={strokeWidth} />;
    case "layers":
      return <Layers size={size} strokeWidth={strokeWidth} />;
    case "wrench":
      return <Wrench size={size} strokeWidth={strokeWidth} />;
  }
}
