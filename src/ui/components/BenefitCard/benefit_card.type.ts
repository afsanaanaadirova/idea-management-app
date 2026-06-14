export type BenefitCardType = {
  icon: React.FC<React.SVGProps<SVGSVGElement>> | React.ComponentType<any>;
  title: string;
  description: string;
  className?: string;
};
