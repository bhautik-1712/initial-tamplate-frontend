import Select, { GroupBase, Props as ReactSelectProps, CSSObjectWithLabel } from "react-select";
import "./ReactSelect.scss";

type MyOptionType = { label: string, value: number|string }

interface SelectCustomProps extends ReactSelectProps<any, false, GroupBase<any>> {
  openMenuOnFocus?: boolean;
  value: MyOptionType;
  onChange: (value: MyOptionType) => void;
  options: MyOptionType[];
  isSearchable?: boolean;
  className?: string;
  isClearable?: boolean;
  placeholder?: string;
  isDisabled?: boolean;
}

interface OptionStyles {
  option: (
    styles: CSSObjectWithLabel,
    state: {
      isDisabled: boolean;
      isFocused: boolean;
      isSelected: boolean;
    }
  ) => CSSObjectWithLabel;
}

const SelectCustom: React.FC<SelectCustomProps> = ({
  openMenuOnFocus,
  value,
  onChange,
  options,
  isSearchable=false,
  className,
  isClearable,
  placeholder,
  isDisabled,
  ...rest
}) => {
  const colourStyles: OptionStyles = {
    option: (styles, { isDisabled, isFocused, isSelected }) => {
      return {
        ...styles,
        backgroundColor: isDisabled
          ? "#008B45"
          : isSelected
            ? "#008B45"
            : isFocused
              ? "transparent"
              : "",
        color: isDisabled ? "#8c8c8c" : isSelected ? "white" : isFocused ? "black" : "black",
        cursor: isDisabled ? "not-allowed" :"pointer",
        zIndex: "2",
        ":active": {
          backgroundColor: isDisabled ? "#008B45" :"#008B45",
          color: isDisabled ? "#008B45" : "white",
        },
      };
    },
  };
  return (
    <>
      <Select
        openMenuOnFocus={openMenuOnFocus}
        value={value}
        onChange={onChange}
        options={options}
        isSearchable={isSearchable}
        {...rest}
        styles={colourStyles}
        isClearable={isClearable}
        className={`react-select-menu ${className}`}
        placeholder={placeholder || ""}
        isDisabled={isDisabled || false}
      />
    </>
  );
};

export default SelectCustom;
