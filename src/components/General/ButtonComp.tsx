import { PlusIcon } from "@/assets/svgComp/General";
import { Button } from "../ui/button";
import RoundLoader from "./RoundLoader";

interface ButtonCompProps {
  className?: string;
  icon?: React.ReactNode;
  showIcon?: boolean;
  disabled?: boolean;
  text: string;
  onClick?: () => void;
  isLoading?: boolean;
}

const ButtonComp: React.FC<ButtonCompProps> = ({
  className,
  icon = <PlusIcon />,
  showIcon = false,
  disabled = false,
  text,
  onClick,
  isLoading = false,
}) => {
  return (
    <div>
      <Button
        onClick={onClick}
        disabled={disabled || isLoading}
        className={`rounded-[12px] w-[100px] h-[36px] bg-primaryBlue text-sm font-medium text-white ${className}`}
      >
        {isLoading ? (
          <RoundLoader/>
        ) : (
          <>
            {showIcon && <div className="mr-1">{icon}</div>}
            {text}
          </>
        )}
      </Button>
    </div>
  );
};

export default ButtonComp;
