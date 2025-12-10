import { MdArrowCircleRight } from "react-icons/md";
import { Link } from "react-router";
export const Button1 = ({children, to, className = ""}) => {
  return (
    <div className="flex items-center">
      <Link
        to={to}
        className={`${className} btn dark:bg-[#351499] bg-primary dark:text-gray-300 rounded-full`}
      >
        {children}
      </Link>
      <MdArrowCircleRight className="-rotate-45 cursor-pointer dark:text-gray-300" size={36} />
    </div>
  );
}
export const Button2 = ({children, onClick, to, className = ""}) => {
  return (
    <Link to={to} onClick={onClick} className={`${className} btn rounded-xl`}>
      {children}
    </Link>
  );
}
