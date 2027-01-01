import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/libs/utils";

const currentStackItems = ["Next.js", "Tailwind CSS", "React"] as const;

export interface CurrentStackProps {
  /** Optional class override for the outer Card container. */
  className?: string;
}

/**
 * Sidebar summary card displaying the primary technology stack.
 * Built with the reusable Neumorphic `Card` primitive from `components/ui`.
 */
export function CurrentStack({ className }: CurrentStackProps) {
  return (
    <Card className={cn("w-full p-4", className)}>
      <CardHeader className="gap-0">
        <CardTitle className="font-sans text-xs font-medium tracking-wide text-neo-muted">
          Current stack
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-2.5">
        <ul className="flex flex-col gap-1">
          {currentStackItems.map((item) => (
            <li
              key={item}
              className="font-heading text-sm font-semibold text-neo-dark"
            >
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
