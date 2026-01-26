import { Loader2 } from "lucide-react";
import { cn } from "../../lib/utils";

const Spinner = ({ className, size = "default", ...props }) => {
    const sizes = {
        default: "h-4 w-4",
        sm: "h-3 w-3",
        lg: "h-6 w-6",
        xl: "h-8 w-8",
    };

    return (
        <Loader2
            className={cn("animate-spin text-blue-600", sizes[size], className)}
            {...props}
        />
    );
};

export { Spinner };
