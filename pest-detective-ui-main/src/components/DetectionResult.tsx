import React from "react";
import { Bug, AlertTriangle, Leaf, Shield, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface PestResult {
  name: string;
  confidence: number;
  description: string;
  damage: string;
  controls: string[];
}

interface DetectionResultProps {
  result: PestResult;
}

const InfoCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ icon, title, children, className, delay = 0 }) => (
  <Card
    className={cn(
      "animate-fade-up border-leaf-light/60 shadow-sm transition-shadow duration-300 hover:shadow-md",
      className
    )}
    style={{ animationDelay: `${delay}ms` }}
  >
    <CardHeader className="flex flex-row items-center gap-3 pb-2">
      <div className="rounded-lg bg-leaf-light p-2">{icon}</div>
      <CardTitle className="text-base">{title}</CardTitle>
    </CardHeader>
    <CardContent className="text-sm leading-relaxed text-muted-foreground">
      {children}
    </CardContent>
  </Card>
);

const DetectionResult: React.FC<DetectionResultProps> = ({ result }) => {
  const confidenceColor =
    result.confidence >= 80
      ? "text-primary"
      : result.confidence >= 50
      ? "text-harvest"
      : "text-destructive";

  return (
    <section className="space-y-4">
      <h2 className="animate-fade-up text-xl font-bold sm:text-2xl">
        Detection Results
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <InfoCard
          icon={<Bug className="h-5 w-5 text-primary" />}
          title="Pest Identified"
          delay={0}
        >
          <span className="text-lg font-bold text-foreground">
            {result.name}
          </span>
        </InfoCard>

        <InfoCard
          icon={<BarChart3 className="h-5 w-5 text-primary" />}
          title="Confidence Score"
          delay={80}
        >
          <div className="flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all duration-700"
                style={{ width: `${result.confidence}%` }}
              />
            </div>
            <span className={cn("text-lg font-bold tabular-nums", confidenceColor)}>
              {result.confidence}%
            </span>
          </div>
        </InfoCard>

        <InfoCard
          icon={<Leaf className="h-5 w-5 text-primary" />}
          title="Description"
          delay={160}
        >
          {result.description}
        </InfoCard>

        <InfoCard
          icon={<AlertTriangle className="h-5 w-5 text-harvest" />}
          title="Crop Damage"
          delay={240}
        >
          {result.damage}
        </InfoCard>
      </div>

      <InfoCard
        icon={<Shield className="h-5 w-5 text-primary" />}
        title="Eco-Friendly Control Methods"
        delay={320}
      >
        <ul className="mt-1 space-y-2">
          {result.controls.map((method, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {method}
            </li>
          ))}
        </ul>
      </InfoCard>
    </section>
  );
};

export default DetectionResult;
