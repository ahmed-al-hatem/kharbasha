import { ArrowRight, Plus, Check, X } from "lucide-react";
import { IconButton } from "../packages/ui/src/components/icon-button";
import { Icon } from "../packages/ui/src/components/icon";
export default function IconButtonExample() {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <IconButton aria-label="Add note" size="sm">
        <Icon icon={Plus} />
      </IconButton>
      <IconButton aria-label="Next page" variant="marker">
        <Icon directional icon={ArrowRight} />
      </IconButton>
      <IconButton aria-label="Saving" loading>
        <Icon icon={Check} />
      </IconButton>
      <IconButton aria-label="Close" size="lg" disabled>
        <Icon icon={X} />
      </IconButton>
    </div>
  );
}
