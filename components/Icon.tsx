import {
  Activity, Cloud, Container, Database, GitCommitHorizontal, GitPullRequest,
  Network, Package, ShieldCheck, Sparkles, Users, type LucideProps,
} from "lucide-react";

const icons = {
  Activity, Cloud, Container, Database, GitCommitHorizontal, GitPullRequest,
  Network, Package, ShieldCheck, Sparkles, Users,
};

export type IconName = keyof typeof icons;

export default function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp {...props} />;
}
