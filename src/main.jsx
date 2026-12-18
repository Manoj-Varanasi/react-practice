import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import CloudGame from "./cloudGame.jsx";
// import Todo from "./todo.jsx";
// import Timer from "./timer.jsx";
// import MovieApplication from "./movieApplication";
// import Faqs from "./faqs";
// import InputLength from './inputLength'
// import Counter from "./counter";
// import FiveStar from "./fiveStar";
// import Password from "./password";
// import Like from "./like";
// import ShoppingCart from "./shoppingCart";
// import Tabs from "./tabs";
// import StopWatch from "./stopWatch";
// import Form from "./form";
// import BookMark from "./bookmark";
// import UserProfile from "./userProfile";
// import Pagination from "./pagination";
// import Clock from "./clock";
// import CountDown from "./countDown";
// import DynamicDropdown from "./dynamicDropdown";
import ExpenseCategory from "./expenseCategory";
// import RandomNumber from "./randomNumber";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ExpenseCategory />
  </StrictMode>,
);
