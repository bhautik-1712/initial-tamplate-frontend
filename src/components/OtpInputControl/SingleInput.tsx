import { memo, useRef, useLayoutEffect, InputHTMLAttributes } from "react";
import usePrevious from "./hooks/usePrevious";

interface SingleOTPInputProps extends InputHTMLAttributes<HTMLInputElement> {
  focus: boolean;
  autoFocus?: boolean;
}

export const SingleOTPInputComponent: React.FC<SingleOTPInputProps> = (props) => {
  const { focus, autoFocus, ...rest } = props;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prevFocus = usePrevious(!!focus);

  useLayoutEffect(() => {
    if (inputRef.current) {
      if (focus && autoFocus) {
        inputRef.current.focus();
      }
      if (focus && autoFocus && focus !== prevFocus) {
        inputRef.current.focus();
        inputRef.current.select();
      }

    }
  }, [autoFocus, focus, prevFocus]);

  return <input ref={ inputRef} {...rest} aria-label="OTPnumber" />;
};

const SingleOTPInput = memo(SingleOTPInputComponent);
export default SingleOTPInput;
