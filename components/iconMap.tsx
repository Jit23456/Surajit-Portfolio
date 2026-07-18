import { IconType } from "react-icons";
import {
  FiServer,
  FiDatabase,
  FiCloud,
  FiTool,
  FiCode,
  FiLayout,
  FiGlobe,
  FiBriefcase,
  FiGrid,
  FiLink,
  FiZap,
  FiSearch,
  FiClipboard,
  FiCheckCircle,
  FiCpu,
  FiPenTool,
  FiMonitor,
  FiUser,
} from "react-icons/fi";
import { FaReact, FaPython, FaRocket, FaBrain } from "react-icons/fa";

const map: Record<string, IconType> = {
  react: FaReact,
  server: FiServer,
  ai: FaBrain,
  python: FaPython,
  database: FiDatabase,
  cloud: FiCloud,
  tools: FiTool,
  design: FiPenTool,
  web: FiGlobe,
  stack: FiCode,
  portfolio: FiUser,
  business: FiBriefcase,
  dashboard: FiGrid,
  api: FiLink,
  automation: FiZap,
  search: FiSearch,
  plan: FiClipboard,
  code: FiCode,
  test: FiCheckCircle,
  rocket: FaRocket,
  cpu: FiCpu,
  layout: FiLayout,
  monitor: FiMonitor,
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = map[name] ?? FiCode;
  return <Cmp className={className} />;
}
